import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, Camera, Upload, CheckCircle2, User } from "lucide-react";

const TOTAL_STEPS = 4;

interface ProfileData {
  fullName: string;
  dateOfBirth: string;
  idNumber: string;
  selfieUrl: string | null;
}

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center mb-6 px-4">
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => {
        const stepNum = i + 1;
        const done = stepNum < current;
        const active = stepNum === current;

        return (
          <div key={i} className="flex items-center">
            {/* Circle node */}
            {done ? (
              /* Completed — solid primary circle with checkmark */
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "hsl(var(--primary))" }}
              >
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                  <path d="M1.5 5L5.5 9L12.5 1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            ) : active ? (
              /* Active — outer ring + inner filled circle */
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ border: "2.5px solid hsl(var(--primary))", background: "white" }}
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ background: "hsl(var(--primary))" }}
                />
              </div>
            ) : (
              /* Future — empty circle with gray border */
              <div
                className="w-8 h-8 rounded-full flex-shrink-0"
                style={{ border: "2px solid #D1D5DB", background: "white" }}
              />
            )}

            {/* Connector line (not after last step) */}
            {i < TOTAL_STEPS - 1 && (
              <div
                className="flex-1 mx-1"
                style={{
                  height: 2,
                  width: 36,
                  background: done ? "hsl(var(--primary))" : "#D1D5DB",
                  borderRadius: 2,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function CompleteProfile() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [data, setData] = useState<ProfileData>({
    fullName: "",
    dateOfBirth: "",
    idNumber: "",
    selfieUrl: null,
  });
  const [errors, setErrors] = useState<Partial<ProfileData>>({});
  const [selfieCapturing, setSelfieCapturing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const maskId = (id: string) =>
    id.length > 4 ? "***" + id.slice(-4) : id;

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setSelfieCapturing(false);
  };

  const openCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      setSelfieCapturing(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }, 100);
    } catch {
      if (fileInputRef.current) fileInputRef.current.click();
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 320;
    canvas.height = video.videoHeight || 240;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const url = canvas.toDataURL("image/jpeg");
    setData((prev) => ({ ...prev, selfieUrl: url }));
    stopStream();
    setStep(4);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setData((prev) => ({ ...prev, selfieUrl: ev.target?.result as string }));
      setStep(4);
    };
    reader.readAsDataURL(file);
  };

  const validateStep1 = () => {
    const errs: Partial<ProfileData> = {};
    if (!data.fullName.trim()) errs.fullName = "Full name is required";
    if (!data.idNumber.trim()) errs.idNumber = "ID number is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Partial<ProfileData> = {};
    if (!data.dateOfBirth) errs.dateOfBirth = "Date of birth is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleStep1Continue = () => {
    if (validateStep1()) setStep(2);
  };

  const handleStep2Continue = () => {
    if (validateStep2()) setStep(3);
  };

  const handleFinish = () => {
    localStorage.setItem("profile_completed", "true");
    localStorage.setItem("profile_data", JSON.stringify(data));
    setDone(true);
  };

  const formatDOB = (raw: string) => {
    if (!raw) return "";
    const d = new Date(raw);
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  };

  if (done) {
    return (
      <div
        className="relative flex flex-col"
        style={{ height: "844px", background: "#fff", fontFamily: "'Inter', system-ui, sans-serif", overflowY: "auto" }}
      >
        {/* Header */}
        <div className="px-5 pt-5 pb-4 flex items-center gap-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
          <div className="w-7 h-7" />
          <span className="flex-1 text-center text-[15px] font-semibold text-gray-800">Complete Your Profile</span>
          <div className="w-7 h-7" />
        </div>

        <div className="flex flex-col items-center px-6 pt-8 pb-10">
          {/* Avatar with checkmark */}
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-100 flex items-center justify-center">
              {data.selfieUrl ? (
                <img src={data.selfieUrl} alt="selfie" className="w-full h-full object-cover" />
              ) : (
                <User size={40} className="text-gray-400" />
              )}
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center border-2 border-white"
              style={{ background: "hsl(var(--primary))" }}
            >
              <CheckCircle2 size={18} color="white" />
            </div>
          </div>

          <h2 className="text-[20px] font-bold text-gray-800 mb-1">Profile Completed</h2>
          <p className="text-[13px] text-gray-500 text-center mb-8">
            Your account is now verified. You can access all features.
          </p>

          {/* Summary card */}
          <div
            className="w-full rounded-2xl px-5 py-5 flex flex-col gap-4"
            style={{ border: "1px solid #E5E7EB", background: "#FAFAFA" }}
          >
            <div>
              <p className="text-[11px] text-gray-400 mb-0.5">Full Name</p>
              <p className="text-[14px] font-semibold text-gray-800">{data.fullName}</p>
            </div>
            <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 12 }}>
              <p className="text-[11px] text-gray-400 mb-0.5">Date of Birth</p>
              <p className="text-[14px] font-semibold text-gray-800">{formatDOB(data.dateOfBirth)}</p>
            </div>
            <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 12 }}>
              <p className="text-[11px] text-gray-400 mb-0.5">ID Number</p>
              <p className="text-[14px] font-semibold text-gray-800">{maskId(data.idNumber)}</p>
            </div>
            <div style={{ borderTop: "1px solid #F3F4F6", paddingTop: 12 }} className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-gray-400 mb-0.5">Selfie</p>
                <p className="text-[14px] font-semibold text-gray-800">Verified</p>
              </div>
              <CheckCircle2 size={20} style={{ color: "hsl(var(--primary))" }} />
            </div>
          </div>

          <button
            onClick={() => navigate("/")}
            className="w-full mt-6 py-4 rounded-2xl text-white font-bold text-[15px] transition-opacity active:opacity-80"
            style={{ background: "hsl(var(--primary))" }}
          >
            Goto Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex flex-col"
      style={{ height: "844px", background: "#fff", fontFamily: "'Inter', system-ui, sans-serif", overflow: "hidden" }}
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-4 flex items-center gap-3" style={{ borderBottom: "1px solid #F3F4F6" }}>
        <button
          onClick={() => {
            if (step > 1) {
              stopStream();
              setStep((s) => s - 1);
            } else {
              navigate(-1);
            }
          }}
          className="w-7 h-7 flex items-center justify-center"
        >
          <ChevronLeft size={22} className="text-gray-700" />
        </button>
        <div className="flex-1 text-center">
          <p className="text-[15px] font-semibold text-gray-800">Complete Your Profile</p>
          <p className="text-[11px] text-gray-400">Step {Math.min(step, TOTAL_STEPS)} of {TOTAL_STEPS}</p>
        </div>
        <div className="w-7 h-7" />
      </div>

      {/* Step indicator */}
      <div className="pt-5 px-5">
        <StepIndicator current={Math.min(step, TOTAL_STEPS)} />
      </div>

      {/* Step 1 — Personal Details */}
      {step === 1 && (
        <div className="flex-1 px-5 pt-2 flex flex-col overflow-y-auto">
          <h2 className="text-[20px] font-bold text-gray-800 mb-1">Personal Details</h2>
          <p className="text-[13px] text-gray-500 mb-6">Enter your personal information to get started.</p>

          <div className="mb-4">
            <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              value={data.fullName}
              onChange={(e) => setData((prev) => ({ ...prev, fullName: e.target.value }))}
              className="w-full px-4 py-3.5 rounded-xl text-[14px] text-gray-800 outline-none transition-all"
              style={{
                border: `1.5px solid ${errors.fullName ? "#EF4444" : "#E5E7EB"}`,
                background: "#F9FAFB",
              }}
            />
            {errors.fullName && <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>}
          </div>

          <div className="mb-6">
            <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
              ID Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g 1098765432"
              value={data.idNumber}
              onChange={(e) => setData((prev) => ({ ...prev, idNumber: e.target.value }))}
              className="w-full px-4 py-3.5 rounded-xl text-[14px] text-gray-800 outline-none transition-all"
              style={{
                border: `1.5px solid ${errors.idNumber ? "#EF4444" : "#E5E7EB"}`,
                background: "#F9FAFB",
              }}
            />
            {errors.idNumber && <p className="text-[11px] text-red-500 mt-1">{errors.idNumber}</p>}
          </div>

          <div className="mt-auto pb-8">
            <button
              onClick={handleStep1Continue}
              className="w-full py-4 rounded-2xl text-white font-bold text-[15px] transition-opacity active:opacity-80"
              style={{ background: "hsl(var(--primary))" }}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 2 — Verify Details */}
      {step === 2 && (
        <div className="flex-1 px-5 pt-2 flex flex-col overflow-y-auto">
          <h2 className="text-[20px] font-bold text-gray-800 mb-1">Verify Your Details</h2>
          <p className="text-[13px] text-gray-500 mb-6">Provide your date of birth for verification.</p>

          <div className="mb-2">
            <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={data.dateOfBirth}
              onChange={(e) => setData((prev) => ({ ...prev, dateOfBirth: e.target.value }))}
              className="w-full px-4 py-3.5 rounded-xl text-[14px] text-gray-800 outline-none transition-all"
              style={{
                border: `1.5px solid ${errors.dateOfBirth ? "#EF4444" : "#E5E7EB"}`,
                background: "#F9FAFB",
              }}
            />
            {errors.dateOfBirth && <p className="text-[11px] text-red-500 mt-1">{errors.dateOfBirth}</p>}
            <p className="text-[11px] text-gray-400 mt-1.5">Make sure to enter the right DOB.</p>
          </div>

          <div className="mt-auto pb-8">
            <button
              onClick={handleStep2Continue}
              className="w-full py-4 rounded-2xl text-white font-bold text-[15px] transition-opacity active:opacity-80"
              style={{ background: "hsl(var(--primary))" }}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3 — Selfie Verification (Camera UI) */}
      {step === 3 && (
        <div className="flex-1 px-5 pt-2 flex flex-col overflow-hidden">
          <h2 className="text-[20px] font-bold text-gray-800 mb-1">Selfie Verification</h2>
          <p className="text-[13px] text-gray-500 mb-5">
            Please take a clear photo of yourself for identity verification.
          </p>

          {selfieCapturing ? (
            <div className="flex-1 flex flex-col items-center">
              <div className="relative w-full rounded-2xl overflow-hidden bg-black" style={{ height: 340 }}>
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
                <button
                  onClick={stopStream}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black bg-opacity-50 flex items-center justify-center text-white text-[18px] font-bold"
                >
                  ×
                </button>
              </div>
              <canvas ref={canvasRef} className="hidden" />
              <button
                onClick={capturePhoto}
                className="mt-5 w-full py-4 rounded-2xl text-white font-bold text-[15px] transition-opacity active:opacity-80"
                style={{ background: "hsl(var(--primary))" }}
              >
                Capture
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col">
              <button
                type="button"
                onClick={openCamera}
                className="flex-1 flex flex-col items-center justify-center rounded-2xl gap-3 transition-colors active:bg-gray-100"
                style={{ border: "2px dashed #D1D5DB", background: "#F9FAFB", minHeight: 240 }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "#E5F0E8" }}
                >
                  <Camera size={30} style={{ color: "hsl(var(--primary))" }} />
                </div>
                <p className="text-[14px] font-semibold" style={{ color: "hsl(var(--primary))" }}>
                  Tap to open camera
                </p>
                <div className="flex items-center gap-3 w-full px-8">
                  <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
                  <span className="text-[12px] text-gray-400">Or</span>
                  <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
                </div>
                <p className="text-[12px] text-gray-400">upload a photo from gallery</p>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
              <canvas ref={canvasRef} className="hidden" />

              <div className="mt-5 pb-8">
                <button
                  onClick={openCamera}
                  className="w-full py-4 rounded-2xl text-white font-bold text-[15px] transition-opacity active:opacity-80"
                  style={{ background: "hsl(var(--primary))" }}
                >
                  Take Selfie First
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Step 4 — Selfie Preview + Finish */}
      {step === 4 && (
        <div className="flex-1 px-5 pt-2 flex flex-col overflow-y-auto">
          <h2 className="text-[20px] font-bold text-gray-800 mb-1">Selfie Verification</h2>
          <p className="text-[13px] text-gray-500 mb-5">
            Please take a clear photo of yourself for identity verification.
          </p>

          <div className="relative rounded-2xl overflow-hidden bg-gray-900 flex items-center justify-center" style={{ height: 340 }}>
            {data.selfieUrl ? (
              <img src={data.selfieUrl} alt="selfie" className="w-full h-full object-cover" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center">
                <User size={36} className="text-gray-400" />
              </div>
            )}
            <div
              className="absolute bottom-0 left-0 right-0 py-2 text-center text-white text-[13px] font-semibold"
              style={{ background: "rgba(0,0,0,0.55)" }}
            >
              Selfie captured
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setData((prev) => ({ ...prev, selfieUrl: null }));
              setStep(3);
            }}
            className="mt-3 text-center text-[13px] font-medium text-gray-500 underline"
          >
            Retake photo
          </button>

          <div className="mt-auto pb-8">
            <button
              onClick={handleFinish}
              className="w-full py-4 rounded-2xl text-white font-bold text-[15px] flex items-center justify-center gap-2 transition-opacity active:opacity-80"
              style={{ background: "hsl(var(--primary))" }}
            >
              Finish <CheckCircle2 size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
