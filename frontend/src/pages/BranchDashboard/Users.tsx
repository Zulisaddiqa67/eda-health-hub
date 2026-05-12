import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Filter,
  Loader2,
  MoreVertical,
  Search,
  Shield,
  Truck,
  UserCircle,
  UserCog,
  Users as UsersIcon,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import apiFetch from "@/api/apiClient";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ManagerRow = {
  id: string;
  fullName?: string;
  email?: string;
  phone?: string;
  status?: string;
  pharmacyName?: string;
};

type TabKey = "all" | "customer" | "managers" | "couriers";

const statusBadgeClass = (status?: string) => {
  if ((status || "").toUpperCase() === "ACTIVE") {
    return "bg-emerald-100 text-emerald-700 border-emerald-200";
  }
  return "bg-amber-100 text-amber-700 border-amber-200";
};

const statusDotClass = (status?: string) => {
  if ((status || "").toUpperCase() === "ACTIVE") {
    return "bg-emerald-500";
  }
  return "bg-amber-500";
};

const Users = () => {
  const [tab, setTab] = useState<TabKey>("all");
  const [search, setSearch] = useState("");
  const [managers, setManagers] = useState<ManagerRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const canManageManagers = user?.role === "CHAIN_ADMIN" || user?.role === "SUPER_ADMIN";

  useEffect(() => {
    const fetchManagers = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await apiFetch("/api/v1/users/branches", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data?.message || "Failed to load managers.");
        }

        const data = await response.json();
        setManagers(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setError(err.message || "Failed to load managers.");
      } finally {
        setLoading(false);
      }
    };

    fetchManagers();
  }, [token]);

  const filteredManagers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) {
      return managers;
    }

    return managers.filter((manager) => {
      const name = (manager.fullName || "").toLowerCase();
      const email = (manager.email || "").toLowerCase();
      const phone = (manager.phone || "").toLowerCase();
      return name.includes(q) || email.includes(q) || phone.includes(q);
    });
  }, [managers, search]);

  const tabs = [
    { key: "all" as TabKey, label: "All Users", icon: UsersIcon, count: filteredManagers.length, disabled: false },
    { key: "customer" as TabKey, label: "Customer", icon: UserCircle, count: 0, disabled: true },
    { key: "managers" as TabKey, label: "Managers", icon: Building2, count: filteredManagers.length, disabled: false },
    { key: "couriers" as TabKey, label: "Couriers", icon: Truck, count: 0, disabled: true },
  ];

  const renderManagerTable = (showCardHeader: boolean) => (
    <div className="border border-border rounded-2xl overflow-hidden">
      {showCardHeader && (
        <div className="px-4 py-3 border-b border-border bg-background/40 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">All Managers</h2>
            {!canManageManagers && (
              <p className="text-xs text-muted-foreground mt-1">Read-only view</p>
            )}
          </div>
          {canManageManagers && (
            <Button
              onClick={() => navigate("/branch-dashboard/managers/add")}
              className="h-10 px-5 rounded-full font-semibold shadow-[0_6px_18px_rgba(16,185,129,0.28)] flex items-center gap-2"
            >
              <Plus size={14} /> Add Manager
            </Button>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/10">
              <th className="px-4 py-3 text-[11px] uppercase tracking-wide font-semibold text-muted-foreground">Manager Name</th>
              <th className="px-4 py-3 text-[11px] uppercase tracking-wide font-semibold text-muted-foreground">Pharmacy</th>
              <th className="px-4 py-3 text-[11px] uppercase tracking-wide font-semibold text-muted-foreground">Contact</th>
              <th className="px-4 py-3 text-[11px] uppercase tracking-wide font-semibold text-muted-foreground">Revenue</th>
              <th className="px-4 py-3 text-[11px] uppercase tracking-wide font-semibold text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-[11px] uppercase tracking-wide font-semibold text-muted-foreground text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {loading && (
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <Loader2 size={24} className="animate-spin text-primary mx-auto" />
                </td>
              </tr>
            )}

            {!loading && error && (
              <tr>
                <td colSpan={6} className="py-10 px-4 text-center text-sm text-destructive">{error}</td>
              </tr>
            )}

            {!loading && !error && filteredManagers.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 px-4 text-center text-sm text-muted-foreground">No managers found</td>
              </tr>
            )}

            {!loading && !error && filteredManagers.map((manager) => (
              <tr key={manager.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center">
                      <Shield size={15} />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground leading-tight">{manager.fullName || "Manager"}</p>
                      <p className="text-xs text-muted-foreground">{manager.id.slice(0, 8).toUpperCase()}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-muted-foreground">
                  {manager.pharmacyName || "None - no pharmacy allocated"}
                </td>
                <td className="px-4 py-4">
                  <p className="text-sm text-foreground">{manager.email || "-"}</p>
                  <p className="text-xs text-muted-foreground">{manager.phone || "-"}</p>
                </td>
                <td className="px-4 py-4 text-sm text-foreground">$0</td>
                <td className="px-4 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusBadgeClass(manager.status)}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass(manager.status)}`} />
                    {(manager.status || "UNKNOWN").toLowerCase()}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  {canManageManagers ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground">
                          <MoreVertical size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem onClick={() => navigate(`/branch-dashboard/managers/${manager.id}/edit`)}>
                          <UserCog size={14} className="mr-2" />
                          Edit Manager
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <section className="py-6 animate-in fade-in duration-500">
      <div className="border border-border rounded-2xl bg-card shadow-sm">
        <div className="px-6 pt-6 pb-4">
          <h1 className="text-[32px] leading-none font-bold text-foreground mb-2">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage patients, managers, and couriers</p>
        </div>

        <div className="border-t border-border px-6 py-3 flex items-center gap-6 overflow-x-auto">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.label}
                onClick={() => {
                  if (item.disabled) {
                    return;
                  }
                  setTab(item.key);
                }}
                disabled={item.disabled}
                className={`inline-flex items-center gap-2 pb-2 border-b-2 text-sm whitespace-nowrap transition-colors ${active ? "border-primary text-primary font-semibold" : "border-transparent text-muted-foreground"} ${item.disabled ? "opacity-45 cursor-not-allowed" : "hover:text-foreground"}`}
              >
                <Icon size={15} />
                <span>{item.label}</span>
                <span className="text-[11px] font-semibold">{item.count}</span>
              </button>
            );
          })}
        </div>

        <div className="border-t border-border px-6 py-4 flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
            />
          </div>
          <Button variant="outline" className="h-11 px-4 rounded-xl flex items-center gap-2">
            <Filter size={15} /> Filters
          </Button>
        </div>

        <div className="px-6 pb-6 space-y-4">
          {(tab === "all" || tab === "managers") && renderManagerTable(true)}

          {(tab === "customer" || tab === "couriers") && (
            <div className="border border-dashed border-border rounded-2xl px-6 py-12 text-center text-sm text-muted-foreground">
              This tab is disabled for now.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Users;
