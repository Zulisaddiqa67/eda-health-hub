import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface IncompleteProfileBannerProps {
  /** Extra wrapper className (e.g. padding/margin) */
  className?: string;
}

/**
 * Shown when the user has not yet completed their profile.
 * Hidden automatically once `profile_completed` is set in localStorage.
 */
export default function IncompleteProfileBanner({ className = "" }: IncompleteProfileBannerProps) {
  const navigate = useNavigate();

  if (localStorage.getItem("profile_completed")) return null;

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => navigate("/complete-profile")}
        className="w-full text-left transition-opacity active:opacity-80 rounded-2xl overflow-hidden"
        style={{ border: "1.5px solid #EAD345" }}
      >
        <div className="px-4 pt-3 pb-2 flex items-center justify-between">
          <div className="flex-1">
            {/* Pill label */}
            <span
              className="inline-block text-[12px] font-semibold px-3 py-0.5 rounded-full mb-1.5"
              style={{ border: "1px solid #A16207", color: "#A16207", background: "transparent" }}
            >
              Incomplete Profile
            </span>
            {/* Subtitle */}
            <p className="text-[13px] font-semibold" style={{ color: "#A16207" }}>
              Complete your profile for a better experience
            </p>
          </div>
          <ChevronRight size={17} color="#A16207" className="flex-shrink-0 ml-3" />
        </div>
        {/* Progress bar */}
        <div className="mx-4 mb-3 rounded-full overflow-hidden" style={{ height: 4, background: "#FECACA" }}>
          <div className="h-full rounded-full" style={{ width: "55%", background: "#EA580C" }} />
        </div>
      </button>
    </div>
  );
}
