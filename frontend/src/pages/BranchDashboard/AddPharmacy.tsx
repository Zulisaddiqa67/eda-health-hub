import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PhoneInput from "react-phone-number-input";
import { isValidPhoneNumber } from "react-phone-number-input";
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
import MapPickerModal from "@/components/BranchDashboard/MapPickerModal";
import { Country, State, City } from "country-state-city";
import { toast } from "@/hooks/use-toast";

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
  const [province, setProvince] = useState("");
  const [country, setCountry] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [managerId, setManagerId] = useState("");
  const [active, setActive] = useState(true);
  const [is24Hours, setIs24Hours] = useState(false);
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [locating, setLocating] = useState(false);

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
        setProvince(b.province || "");
        setCountry(b.country || "");
        setLicenseNumber(b.licenseNumber || "");
        setPhone(b.phone || "");
        setEmail(b.email || "");
        setManagerId(data.managerId || UNASSIGNED_MANAGER_VALUE);
        setActive((b.status || "active").toLowerCase() === "active");
        setIs24Hours(Boolean(b.is24Hours));
        if (b.latitude != null) setLat(Number(b.latitude));
        if (b.longitude != null) setLng(Number(b.longitude));
      } catch (e: any) {
        setError(e.message || "Failed to load pharmacy.");
      } finally {
        setInitialLoading(false);
      }
    };
    fetch();
  }, [pharmacyId, token]);

  const reverseGeocode = async (pickedLat: number, pickedLng: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pickedLat}&lon=${pickedLng}&addressdetails=1&zoom=18`,
        {
          headers: {
            Accept: "application/json",
          },
        }
      );
      if (!res.ok) return;

      const data = await res.json();
      const a = data?.address || {};
      const nextCity = a.city || a.town || a.village || a.county || "";
      const nextProvince = a.state || a.region || "";
      const nextCountry = a.country || "";

      if (nextCity) setCity(nextCity);
      if (nextProvince) setProvince(nextProvince);
      if (nextCountry) setCountry(nextCountry);

      if (!address.trim() && data?.display_name) {
        const compactAddress = String(data.display_name)
          .split(",")
          .slice(0, 3)
          .join(",")
          .trim();
        setAddress(compactAddress);
      }
    } catch {
      // non-fatal: user can still type values manually
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    setLocating(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const pickedLat = pos.coords.latitude;
        const pickedLng = pos.coords.longitude;
        setLat(pickedLat);
        setLng(pickedLng);
        await reverseGeocode(pickedLat, pickedLng);
        setLocating(false);
      },
      () => {
        setLocating(false);
        setError("Could not get your location. Please allow location permission.");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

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
      province: province.trim(),
      country: country.trim(),
      licenseNumber: licenseNumber.trim(),
      phone: phone.trim(),
      email: email.trim(),
      is24Hours,
      managerId: managerId || null,
      status: active ? "active" : "inactive",
      ...(lat !== null && { latitude: lat }),
      ...(lng !== null && { longitude: lng }),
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

      toast({
        variant: "success",
        description: isEditMode ? "Pharmacy has been updated successfully" : "Pharmacy has been added successfully",
      });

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
    <div className="w-full space-y-4 md:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-5 items-start">
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-6 border-b border-border">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {isEditMode ? "Edit Pharmacy" : "Add New Pharmacy"}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {isEditMode ? "Update pharmacy details" : "Enter pharmacy details to add to inventory"}
            </p>
          </div>

          <div className="p-6 space-y-6">

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <p className="text-[11px] font-semibold uppercase text-[#9aa4b2] tracking-wider">Basic Info</p>

            <div>
              <Label htmlFor="branchName" className="text-sm font-semibold text-foreground">
                Pharmacy Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="branchName"
                placeholder="e.g., Nahda Pharmacy"
                value={branchName}
                onChange={(e) => setBranchName(e.target.value)}
                className="mt-2 h-11"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="licenseNumber" className="text-sm font-semibold text-foreground">
                  License Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="licenseNumber"
                  placeholder="e.g., PHR-222-138-001"
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  className="mt-2 h-11"
                />
              </div>

              <div>
                <Label htmlFor="manager" className="text-sm font-semibold text-foreground">
                  Assign Manager <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={managerId || UNASSIGNED_MANAGER_VALUE}
                  onValueChange={setManagerId}
                >
                  <SelectTrigger className="mt-2 h-11">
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

            <p className="text-[11px] font-semibold uppercase text-[#9aa4b2] tracking-wider pt-3">
              Location Details
            </p>

            <div>
              <Label htmlFor="address" className="text-sm font-semibold text-foreground">
                Location / Address <span className="text-red-500">*</span>
              </Label>
              <div className="mt-2 flex items-center gap-3">
                <Input
                  id="address"
                  placeholder="e.g., 123 Main Street"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="h-11"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setMapOpen(true)}
                  className="h-11 px-4 min-w-[140px] text-[#245cff] border-[#b8ccff] hover:bg-[#245cff]/5"
                >
                  <MapPin size={15} className="mr-2" />
                  Select on Map
                </Button>
              </div>
            </div>

            {/* Country/Province/City dropdowns using country-state-city */}
            {(() => {
              const countries = Country.getAllCountries();
              const selectedCountry = countries.find(c => c.name === country);
              const states = selectedCountry ? State.getStatesOfCountry(selectedCountry.isoCode) : [];
              const selectedState = states.find(s => s.name === province);
              const cities = (selectedCountry && selectedState) ? City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode) : [];
              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <Label htmlFor="country" className="text-sm font-semibold text-foreground">
                      Country <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={selectedCountry?.isoCode || ""}
                      onValueChange={val => {
                        const c = countries.find(x => x.isoCode === val);
                        if (c) {
                          setCountry(c.name);
                          setProvince("");
                          setCity("");
                        }
                      }}
                    >
                      <SelectTrigger className="mt-2 h-11">
                        <SelectValue placeholder="Select Country" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {countries.map(c => (
                          <SelectItem key={c.isoCode} value={c.isoCode}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="province" className="text-sm font-semibold text-foreground">
                      State / Province <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={selectedState?.isoCode || ""}
                      onValueChange={val => {
                        const s = states.find(x => x.isoCode === val);
                        if (s) {
                          setProvince(s.name);
                          setCity("");
                        }
                      }}
                      disabled={!selectedCountry}
                    >
                      <SelectTrigger className="mt-2 h-11">
                        <SelectValue placeholder="Select Province" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {states.map(s => (
                          <SelectItem key={s.isoCode} value={s.isoCode}>{s.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="city" className="text-sm font-semibold text-foreground">
                      City <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={city || ""}
                      onValueChange={val => setCity(val)}
                      disabled={!selectedCountry || !selectedState}
                    >
                      <SelectTrigger className="mt-2 h-11">
                        <SelectValue placeholder="Select City" />
                      </SelectTrigger>
                      <SelectContent className="max-h-[300px]">
                        {cities.map(c => (
                          <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              );
            })()}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="latitude" className="text-sm font-semibold text-foreground">
                  Latitude <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="latitude"
                  placeholder="0"
                  value={lat !== null ? String(lat) : ""}
                  onChange={(e) => {
                    const parsed = Number.parseFloat(e.target.value);
                    setLat(Number.isFinite(parsed) ? parsed : null);
                  }}
                  className="mt-2 h-11 font-mono text-sm"
                />
              </div>
              <div>
                <Label htmlFor="longitude" className="text-sm font-semibold text-foreground">
                  Longitude <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="longitude"
                  placeholder="0"
                  value={lng !== null ? String(lng) : ""}
                  onChange={(e) => {
                    const parsed = Number.parseFloat(e.target.value);
                    setLng(Number.isFinite(parsed) ? parsed : null);
                  }}
                  className="mt-2 h-11 font-mono text-sm"
                />
              </div>
            </div>

            <p className="text-[11px] font-semibold uppercase text-[#9aa4b2] tracking-wider pt-2">
              Contact Information
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label htmlFor="phone" className="text-sm font-semibold text-foreground">
                  Phone <span className="text-red-500">*</span>
                </Label>
                <PhoneInput
                  id="phone"
                  international
                  defaultCountry="US"
                  placeholder="e.g., +1 (555) 123-4567"
                  value={phone || undefined}
                  onChange={(value) => setPhone(value || "")}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="e.g., contact@pharmacy.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 h-11"
                />
              </div>
            </div>
          </div>
          </div>
        </div>

        <div className="space-y-3 lg:sticky lg:top-24">
          <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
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
                className="data-[state=checked]:bg-[#10a271] mt-0.5"
              />
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-foreground text-sm">Open 24 Hours</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Mark this pharmacy as available around the clock
                </p>
              </div>
              <Switch
                checked={is24Hours}
                onCheckedChange={setIs24Hours}
                className="data-[state=checked]:bg-[#10a271] mt-0.5"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="h-11 flex-1"
              onClick={() => navigate("/branch-dashboard/pharmacies")}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              className="h-11 flex-1 bg-[#10a271] hover:bg-[#0d8b61] text-white"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading && <Loader2 size={16} className="animate-spin mr-2" />}
              {isEditMode ? "Save" : "Add Pharmacy"}
            </Button>
          </div>
        </div>
      </div>

      <MapPickerModal
        open={mapOpen}
        onClose={() => setMapOpen(false)}
        onConfirm={async (pickedLat, pickedLng) => {
          setLat(pickedLat);
          setLng(pickedLng);
          await reverseGeocode(pickedLat, pickedLng);
        }}
        initialLat={lat}
        initialLng={lng}
        title="Pick Pharmacy Location"
      />
    </div>
  );
};

export default AddPharmacy;
