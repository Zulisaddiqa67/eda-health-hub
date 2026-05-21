import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import apiFetch from "@/api/apiClient";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import PhoneInput from "react-phone-number-input";
import { isValidPhoneNumber } from "react-phone-number-input";

const AddManager = () => {
  const navigate = useNavigate();
  const { managerId } = useParams();
  const { token } = useAuth();
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditMode = useMemo(() => Boolean(managerId), [managerId]);

  useEffect(() => {
    const fetchManager = async () => {
      if (!managerId) {
        return;
      }

      setInitialLoading(true);
      setError(null);
      try {
        const response = await apiFetch(`/api/v1/users/managers/${managerId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const data = await response.json().catch(() => ({}));
          throw new Error(data?.message || "Failed to load manager.");
        }

        const data = await response.json();
        setFullName(data?.fullName || "");
        setMobile(data?.phone || "");
        setEmail(data?.email || "");
      } catch (err: any) {
        setError(err.message || "Failed to load manager.");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchManager();
  }, [managerId, token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (mobile && !isValidPhoneNumber(mobile)) {
      setError("Please enter a valid mobile number.");
      setLoading(false);
      return;
    }

    try {
      const endpoint = isEditMode ? `/api/v1/users/managers/${managerId}` : "/api/v1/users/managers";
      const method = isEditMode ? "PUT" : "POST";

      const response = await apiFetch(endpoint, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName,
          phone: mobile,
          email,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.message || `Failed to ${isEditMode ? "update" : "add"} manager. Please try again.`);
      }

      toast.success(
        isEditMode ? "User has been updated successfully" : "User has been added successfully"
      );

      navigate("/branch-dashboard/users");
    } catch (err: any) {
      setError(err.message || `Failed to ${isEditMode ? "update" : "add"} manager. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="pt-10 pb-8 flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="w-full pt-6 space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <form onSubmit={handleSubmit} className="max-w-[860px] bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-6 border-b border-border">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">{isEditMode ? "Edit Manager" : "Add New Manager"}</h1>
          <p className="text-sm text-muted-foreground mt-1">{isEditMode ? "Update manager details" : "Enter manager details to add to inventory"}</p>
        </div>

        <div className="px-6 py-6">
          <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase mb-5">Manager Info</p>

          <div className="space-y-5">
            <div>
              <label className="block text-[13px] font-semibold text-foreground mb-2" htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            type="text"
            className="w-full h-11 px-4 border border-border rounded-xl bg-background/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
            placeholder="e.g., John Doe"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            required
          />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-foreground mb-2" htmlFor="mobile">Mobile Number *</label>
              <PhoneInput
                id="mobile"
                international
                defaultCountry="CM"
                placeholder="Enter your mobile number"
                value={mobile || undefined}
                onChange={(value) => setMobile(value || "")}
                required
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-foreground mb-2" htmlFor="email">Email*</label>
          <input
            id="email"
            type="email"
            className="w-full h-11 px-4 border border-border rounded-xl bg-background/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
            placeholder="manager@gmail.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
            </div>

            {error && <div className="text-destructive text-sm">{error}</div>}

            <div className="pt-3 border-t border-border flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                className="h-11 sm:w-[220px] rounded-xl font-semibold"
                onClick={() => navigate(-1)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-11 sm:w-[220px] rounded-xl font-semibold shadow-[0_6px_16px_rgba(16,185,129,0.35)]"
                disabled={loading}
              >
                {loading ? (isEditMode ? "Updating..." : "Adding...") : (isEditMode ? "Save Changes" : "Add Manager")}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddManager;
