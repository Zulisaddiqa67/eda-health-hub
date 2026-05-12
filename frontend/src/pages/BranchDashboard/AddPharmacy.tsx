import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import apiFetch from "@/api/apiClient";
import { useAuth } from "@/context/AuthContext";

interface Manager {
  id: string;
  fullName: string;
  phone: string;
  email: string;
}

const UNASSIGNED_MANAGER_VALUE = "__UNASSIGNED__";

const AddPharmacy = () => {
  const navigate = useNavigate();
  const { pharmacyId } = useParams();
  const { token } = useAuth();
  const isEditMode = useMemo(() => Boolean(pharmacyId), [pharmacyId]);

  const [branchName, setBranchName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [managerId, setManagerId] = useState("");
  const [active, setActive] = useState(true);

  const [managers, setManagers] = useState<Manager[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load available managers for the dropdown
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const res = await apiFetch("/api/v1/users/branches", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          setManagers(await res.json());
        }
      } catch {
        // non-fatal
      }
    };
    fetchManagers();
  }, [token]);

  // Load existing pharmacy data in edit mode
  useEffect(() => {
    if (!pharmacyId) return;
    const fetch = async () => {
      setInitialLoading(true);
      setError(null);
      try {
        const res = await apiFetch(`/api/v1/branches/${pharmacyId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          const d = await res.json().catch(() => ({}));
          throw new Error(d?.message || "Failed to load pharmacy.");
        }
        const data = await res.json();
        const b = data.branch ?? data;
        setBranchName(b.branchName || "");
        setAddress(b.address || "");
        setCity(b.city || "");
        setLicenseNumber(b.licenseNumber || "");
        setPhone(b.phone || "");
        setEmail(b.email || "");
        setManagerId(data.managerId || UNASSIGNED_MANAGER_VALUE);
        setActive((b.status || "active").toLowerCase() === "active");
      } catch (e: any) {
        setError(e.message || "Failed to load pharmacy.");
      } finally {
        setInitialLoading(false);
      }
    };
    fetch();
  }, [pharmacyId, token]);

  const handleSubmit = async () => {
    if (!branchName.trim()) {
      setError("Pharmacy name is required.");
      return;
    }
    if (!licenseNumber.trim()) {
      setError("License number is required.");
      return;
    }

    setLoading(true);
    setError(null);

    const body = {
      branchName: branchName.trim(),
      address: address.trim(),
      city: city.trim(),
      licenseNumber: licenseNumber.trim(),
      phone: phone.trim(),
      email: email.trim(),
      managerId: managerId || null,
      status: active ? "active" : "inactive",
    };

    const normalizedManagerId =
      managerId && managerId !== UNASSIGNED_MANAGER_VALUE ? managerId : null;

    try {
      const res = isEditMode
        ? await apiFetch(`/api/v1/branches/${pharmacyId}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ ...body, managerId: normalizedManagerId }),
          })
        : await apiFetch("/api/v1/branches", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ ...body, managerId: normalizedManagerId }),
          });

      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d?.message || "Failed to save pharmacy.");
      }

      navigate("/branch-dashboard/pharmacies");
    } catch (e: any) {
      setError(e.message || "Failed to save pharmacy.");
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="py-6 flex justify-center items-center h-64 text-muted-foreground">
        <Loader2 className="animate-spin mr-2" size={18} /> Loading...
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">
          {isEditMode ? "Edit Pharmacy" : "Add New Pharmacy"}
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {isEditMode
            ? "Update pharmacy details"
            : "Enter pharmacy details to add to inventory"}
        </p>
      </div>

      <div className="flex gap-6 items-start">
        {/* Main form */}
        <div className="flex-1 bg-white rounded-xl border border-border p-6 space-y-6">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
              {error}
            </div>
          )}

          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-4">
              Pharmacy Info
            </p>
            <div className="space-y-4">
              <div>
                <Label htmlFor="branchName" className="text-sm font-medium">
                  Pharmacy Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="branchName"
                  placeholder="e.g., Nahda Pharmacy"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="address" className="text-sm font-medium">
                  Location <span className="text-red-500">*</span>
                </Label>
                <div className="relative mt-1.5">
                  <Input
                    id="address"
                    placeholder="e.g., 243 Main st, NY"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="pr-10"
                  />
                  <MapPin
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1a6b4a]"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="licenseNumber" className="text-sm font-medium">
                  License Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="licenseNumber"
                  placeholder="e.g., PHR-222"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-medium">
                  Phone
                </Label>
                <Input
                  id="phone"
                  placeholder="e.g., +1 555-000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="e.g., pharmacy@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="manager" className="text-sm font-medium">
                  Assign Manager <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={managerId || UNASSIGNED_MANAGER_VALUE}
                  onValueChange={setManagerId}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={UNASSIGNED_MANAGER_VALUE}>Unassigned</SelectItem>
                    {managers.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.fullName} — {m.phone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="w-72 space-y-4">
          <div className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-foreground text-sm">Activate Pharmacy</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Enable this pharmacy to make it visible and available for purchase.
                </p>
              </div>
              <Switch
                checked={active}
                onCheckedChange={setActive}
                className="data-[state=checked]:bg-[#1a6b4a] mt-0.5"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/branch-dashboard/pharmacies")}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              className="w-full bg-[#1a6b4a] hover:bg-[#155a3e] text-white"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading && <Loader2 size={16} className="animate-spin mr-2" />}
              {isEditMode ? "Save Changes" : "Add Pharmacy"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddPharmacy;
