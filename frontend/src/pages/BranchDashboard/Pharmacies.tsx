import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Filter, MoreVertical, Pencil, Power, Trash2, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import apiFetch from "@/api/apiClient";
import { useAuth } from "@/context/AuthContext";
import MapPickerModal from "@/components/BranchDashboard/MapPickerModal";

interface Branch {
  branchId: string;
  branchName: string;
  licenseNumber: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  status: string;
  documentApproval: string;
  latitude?: number | null;
  longitude?: number | null;
}

interface BranchWithManager {
  branch: Branch;
  managerId: string | null;
  managerName: string | null;
  managerPhone: string | null;
}

const StatusBadge = ({ status }: { status: string }) => {
  const s = (status || "").toLowerCase();
  if (s === "active") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
        active
      </span>
    );
  }
  if (s === "inactive") {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
        inactive
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
      {status || "pending"}
    </span>
  );
};

const Pharmacies = () => {
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const isChainAdmin = user?.role === "CHAIN_ADMIN";

  const [pharmacies, setPharmacies] = useState<BranchWithManager[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<BranchWithManager | null>(null);
  const [mapTarget, setMapTarget] = useState<BranchWithManager | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const fetchPharmacies = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch("/api/v1/branches", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d?.message || "Failed to load pharmacies.");
      }
      setPharmacies(await res.json());
    } catch (e: any) {
      setError(e.message || "Network error.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPharmacies();
  }, []);

  const handleDeactivate = async (bm: BranchWithManager) => {
    try {
      await apiFetch(`/api/v1/branches/${bm.branch.branchId}/deactivate`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccessMsg("Pharmacy deactivated.");
      fetchPharmacies();
    } catch {
      setError("Failed to deactivate pharmacy.");
    }
  };

  const handleActivate = async (bm: BranchWithManager) => {
    try {
      await apiFetch(`/api/v1/branches/${bm.branch.branchId}/activate`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccessMsg("Pharmacy activated.");
      fetchPharmacies();
    } catch {
      setError("Failed to activate pharmacy.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiFetch(`/api/v1/branches/${deleteTarget.branch.branchId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setDeleteTarget(null);
      setSuccessMsg("Pharmacy deleted.");
      fetchPharmacies();
    } catch {
      setError("Failed to delete pharmacy.");
    }
  };

  const handleSaveLocation = async (lat: number, lng: number) => {
    if (!mapTarget) return;
    try {
      await apiFetch(`/api/v1/branches/${mapTarget.branch.branchId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ latitude: lat, longitude: lng }),
      });
      setSuccessMsg("Location saved.");
      setMapTarget(null);
      fetchPharmacies();
    } catch {
      setError("Failed to save location.");
    }
  };

  const filtered = pharmacies.filter((bm) => {
    const q = search.toLowerCase();
    return (
      bm.branch.branchName?.toLowerCase().includes(q) ||
      bm.branch.licenseNumber?.toLowerCase().includes(q) ||
      bm.branch.city?.toLowerCase().includes(q) ||
      bm.managerName?.toLowerCase().includes(q)
    );
  });

  return (
    <section className="py-6 animate-in fade-in duration-500">
      <div className="border border-border rounded-2xl bg-card shadow-sm">
        <div className="px-6 pt-6 pb-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pharmacies Management</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage pharmacies</p>
          </div>
          {isChainAdmin && (
            <Button
              className="bg-[#1a6b4a] hover:bg-[#155a3e] text-white gap-2"
              onClick={() => navigate("/branch-dashboard/pharmacies/add")}
            >
              <Plus size={16} />
              Add Pharmacy
            </Button>
          )}
        </div>

        {successMsg && (
          <div className="px-6 pb-4">
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2.5 rounded-lg">
              <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
              {successMsg}
              <button className="ml-auto text-green-500 hover:text-green-700" onClick={() => setSuccessMsg(null)}>✕</button>
            </div>
          </div>
        )}

        <div className="border-t border-border px-6 py-4 flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter size={16} />
            Filters
          </Button>
        </div>

        <div className="border-t border-border px-6 pb-6 pt-4">
          <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-4 border-b border-border">
          <span className="font-semibold text-foreground">Pharmacies</span>
          <span className="bg-[#e8f5ee] text-[#1a6b4a] text-xs font-medium px-2 py-0.5 rounded-full">
            {filtered.length}
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20 text-muted-foreground text-sm">
            Loading...
          </div>
        ) : error ? (
          <div className="flex flex-col items-center py-20 text-red-500 text-sm gap-2">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={fetchPharmacies}>Retry</Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center py-20 text-muted-foreground/40">
            <Store size={40} strokeWidth={1} />
            <p className="mt-3 text-sm">No pharmacies found</p>
            {isChainAdmin && (
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={() => navigate("/branch-dashboard/pharmacies/add")}
              >
                Add your first pharmacy
              </Button>
            )}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-muted-foreground uppercase border-b border-border bg-muted/30">
                <th className="px-5 py-3 text-left font-semibold">Pharmacy</th>
                <th className="px-5 py-3 text-left font-semibold">Contact</th>
                <th className="px-5 py-3 text-left font-semibold">Location</th>
                <th className="px-5 py-3 text-left font-semibold">Orders</th>
                <th className="px-5 py-3 text-left font-semibold">Revenue</th>
                <th className="px-5 py-3 text-left font-semibold">Manager</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
                {isChainAdmin && <th className="px-5 py-3 text-left font-semibold">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((bm) => (
                <tr key={bm.branch.branchId} className="border-b border-border last:border-0 hover:bg-muted/10 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#e8f5ee] flex items-center justify-center flex-shrink-0">
                        <Store size={16} className="text-[#1a6b4a]" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{bm.branch.branchName}</p>
                        <p className="text-xs text-muted-foreground">{bm.branch.licenseNumber}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-foreground">{bm.branch.email || "—"}</p>
                    <p className="text-muted-foreground text-xs">{bm.branch.phone || ""}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-foreground">
                      {[bm.branch.address, bm.branch.city].filter(Boolean).join(", ") || "—"}
                    </p>
                    <button
                      className="text-xs text-[#1a6b4a] underline underline-offset-2 hover:text-[#155a3e] mt-0.5"
                      onClick={() => setMapTarget(bm)}
                    >
                      {bm.branch.latitude ? "View map" : "Pick on map"}
                    </button>
                  </td>
                  <td className="px-5 py-4 text-foreground">—</td>
                  <td className="px-5 py-4 text-foreground">—</td>
                  <td className="px-5 py-4">
                    {bm.managerName ? (
                      <>
                        <p className="text-foreground">{bm.managerName}</p>
                        <p className="text-xs text-muted-foreground">{bm.managerPhone}</p>
                      </>
                    ) : (
                      <span className="text-muted-foreground italic text-xs">Unassigned</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={bm.branch.status} />
                  </td>
                  {isChainAdmin && (
                    <td className="px-5 py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                          <DropdownMenuItem
                            className="gap-2 cursor-pointer"
                            onClick={() =>
                              navigate(`/branch-dashboard/pharmacies/${bm.branch.branchId}/edit`)
                            }
                          >
                            <Pencil size={14} />
                            Edit Pharmacy
                          </DropdownMenuItem>
                          {bm.branch.status?.toLowerCase() === "inactive" ? (
                            <DropdownMenuItem
                              className="gap-2 cursor-pointer text-green-600 focus:text-green-600"
                              onClick={() => handleActivate(bm)}
                            >
                              <Power size={14} />
                              Activate
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              className="gap-2 cursor-pointer text-yellow-600 focus:text-yellow-600"
                              onClick={() => handleDeactivate(bm)}
                            >
                              <Power size={14} />
                              Deactivate
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            className="gap-2 cursor-pointer text-red-600 focus:text-red-600"
                            onClick={() => setDeleteTarget(bm)}
                          >
                            <Trash2 size={14} />
                            Delete Pharmacy
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
          </div>
        </div>
      </div>

      {/* Delete confirm dialog */}
      <AlertDialog open={Boolean(deleteTarget)} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Pharmacy</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>{deleteTarget?.branch.branchName}</strong>? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={handleDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Map picker modal */}
      <MapPickerModal
        open={Boolean(mapTarget)}
        onClose={() => setMapTarget(null)}
        onConfirm={handleSaveLocation}
        initialLat={mapTarget?.branch.latitude ?? null}
        initialLng={mapTarget?.branch.longitude ?? null}
        readOnly={false}
        title={mapTarget?.branch.branchName ?? "Pick Location"}
      />
    </section>
  );
};

export default Pharmacies;
