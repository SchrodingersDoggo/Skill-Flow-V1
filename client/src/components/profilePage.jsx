import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/axios";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Briefcase, Mail, GraduationCap,
  Pencil, Clock, ArrowLeft, User,
  Shield, ShieldCheck, FileText, ChevronRight,
} from "lucide-react";


function SkeletonCard({ className = "" }) {
  return (
    <div className={`animate-pulse rounded-xl border border-slate-100 bg-white p-5 ${className}`}>
      <div className="mb-4 h-3 w-24 rounded bg-slate-100" />
      <div className="space-y-3">
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  );
}

function EmptyState({ label, action, onAction }) {
  return (
    <button
      type="button"
      onClick={onAction}
      className="group flex w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-200 py-7 transition-colors hover:border-blue-300 hover:bg-blue-50/40 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
    >
      <p className="text-[0.8rem] text-slate-400 group-hover:text-slate-500">{label}</p>
      <span className="text-[0.78rem] font-semibold text-blue-500 group-hover:text-blue-600">
        {action} →
      </span>
    </button>
  );
}

function InfoRow({ icon: Icon, label, value, iconBg = "bg-slate-100", iconColor = "text-slate-500" }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${iconBg}`}>
        <Icon size={13} className={iconColor} aria-hidden />
      </div>
      <div className="min-w-0">
        <div className="text-[0.62rem] font-semibold uppercase tracking-wider text-slate-400">{label}</div>
        <div className="truncate text-[0.82rem] font-medium text-slate-700">{value}</div>
      </div>
    </div>
  );
}



export function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  
  const fetchProfile = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.get("/user/getProfile", { signal });
      if (!response?.data?.user) throw new Error("Invalid response from server");
      setUser(response.data.user);
    } catch (err) {
      if (err?.name === "CanceledError" || err?.name === "AbortError") return;
      setError(err?.response?.data?.message || err?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchProfile(controller.signal);
    return () => controller.abort();
  }, [fetchProfile]);

  
  const displayName    = user?.name            ?? "Unknown User";
  const displayEmail   = user?.email           ?? "—";
  const displayRole    = user?.role            ?? "—";
  const displayStatus  = user?.EmploymentStatus ?? "—";
  const isVerified     = Boolean(user?.verified);
  const isRecruiter    = displayRole === "recruiter";
  const isPlaced       = displayStatus === "Placed";
  const joinedDate     = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : null;

  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f9fb] [font-family:'DM_Sans',sans-serif]">
        <div className="h-36 w-full bg-slate-200" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          
          <div className="-mt-12 mb-4 h-24 w-24 animate-pulse rounded-full bg-slate-300 ring-4 ring-[#f8f9fb]" />
          
          <div className="mb-7 space-y-2">
            <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
            <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
          </div>
          <div className="grid grid-cols-1 gap-4 pb-16 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-1">
              <SkeletonCard />
              <SkeletonCard />
            </div>
            <div className="space-y-4 lg:col-span-2">
              <SkeletonCard className="min-h-[160px]" />
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => <SkeletonCard key={i} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-[#f8f9fb] [font-family:'DM_Sans',sans-serif]">
        <div className="rounded-xl border border-red-100 bg-red-50 px-6 py-5 text-center">
          <p className="text-[0.875rem] font-semibold text-red-600">{error}</p>
          <p className="mt-1 text-[0.78rem] text-red-400">Please try again or contact support.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => fetchProfile()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-[0.8rem] font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-[0.8rem] font-medium text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft size={13} aria-hidden /> Go home
          </button>
        </div>
      </div>
    );
  }

  //profile
  return (
    <div className="min-h-screen bg-[#f8f9fb] [font-family:'DM_Sans',sans-serif]">

      
      <div className="relative h-36 w-full overflow-hidden bg-gradient-to-r from-slate-800 to-slate-700">
        <div className="absolute right-0 top-0 h-full w-64 bg-gradient-to-l from-blue-600/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">

        
        <div className="-mt-12">
          <Avatar className="h-24 w-24 ring-4 ring-[#f8f9fb] shadow-[0_4px_16px_rgba(0,0,0,0.1)]">
            <AvatarImage
              src={user?.photoUrl || undefined}
              alt={displayName}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
            <AvatarFallback className="bg-blue-600 text-[1.5rem] font-bold text-white">
              {displayName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        
        <div className="mb-7 mt-3 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-slate-900">
                {displayName}
              </h1>
              {isVerified && (
                <ShieldCheck size={17} className="shrink-0 text-blue-500" aria-label="Verified account" />
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[0.7rem] font-semibold capitalize ${
                isRecruiter ? "bg-slate-800 text-white" : "bg-blue-600 text-white"
              }`}>
                {displayRole}
              </span>
              <span className="text-slate-300" aria-hidden>·</span>
              <span className={`text-[0.78rem] font-medium ${isPlaced ? "text-emerald-600" : "text-amber-600"}`}>
                {displayStatus}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/profile/edit")}
            className="mt-1 flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[0.8rem] font-semibold text-slate-600 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Edit your profile"
          >
            <Pencil size={13} aria-hidden />
            Edit Profile
          </button>
        </div>

        
        <div className="grid grid-cols-1 gap-4 pb-16 lg:grid-cols-3">

          
          <div className="flex flex-col gap-4 lg:col-span-1">

            
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-slate-400">
                Contact Information
              </h2>
              <div className="space-y-3.5">
                <InfoRow
                  icon={Mail}
                  label="Email"
                  value={displayEmail}
                  iconBg="bg-blue-50"
                  iconColor="text-blue-600"
                />
                {joinedDate && (
                  <InfoRow
                    icon={Clock}
                    label="Member Since"
                    value={joinedDate}
                  />
                )}
              </div>
            </div>

            {/* Qualification */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-slate-400">
                  Qualification
                </h2>
                <button
                  type="button"
                  onClick={() => navigate("/profile/edit")}
                  className="flex items-center gap-0.5 text-[0.72rem] font-semibold text-blue-600 hover:text-blue-700 focus:outline-none"
                  aria-label="Edit qualification"
                >
                  <Pencil size={11} aria-hidden /> Edit
                </button>
              </div>
              {user?.qualification ? (
                <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
                  <GraduationCap size={15} className="shrink-0 text-blue-600" aria-hidden />
                  <span className="text-[0.85rem] font-medium text-slate-700">
                    {user.qualification}
                  </span>
                </div>
              ) : (
                <EmptyState
                  label="No qualification added"
                  action="Add qualification"
                  onAction={() => navigate("/profile/edit")}
                />
              )}
            </div>

            {/* Verification */}
            <div className={`flex items-center gap-3 rounded-xl border p-4 shadow-sm ${
              isVerified ? "border-blue-100 bg-blue-50/60" : "border-slate-200 bg-white"
            }`}>
              {isVerified
                ? <ShieldCheck size={18} className="shrink-0 text-blue-500" aria-hidden />
                : <Shield size={18} className="shrink-0 text-slate-300" aria-hidden />
              }
              <div>
                <div className="text-[0.82rem] font-semibold text-slate-800">
                  {isVerified ? "Verified Account" : "Not Yet Verified"}
                </div>
                <div className="text-[0.72rem] leading-snug text-slate-500">
                  {isVerified
                    ? "Your identity has been confirmed."
                    : "Verify your account to increase trust with employers."}
                </div>
              </div>
            </div>

          </div>

          {/* ── Right column ── */}
          <div className="flex flex-col gap-4 lg:col-span-2">

            {/* About */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-slate-400">About</h2>
                <button
                  type="button"
                  onClick={() => navigate("/profile/edit")}
                  className="flex items-center gap-0.5 text-[0.72rem] font-semibold text-blue-600 hover:text-blue-700 focus:outline-none"
                  aria-label="Edit bio"
                >
                  <Pencil size={11} aria-hidden /> Edit
                </button>
              </div>
              {user?.description ? (
                <p className="text-[0.875rem] leading-[1.8] text-slate-600">{user.description}</p>
              ) : (
                <EmptyState
                  label="No bio added yet"
                  action="Write a short bio"
                  onAction={() => navigate("/profile/edit")}
                />
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: isRecruiter ? Briefcase : User,
                  iconBg: "bg-blue-50",
                  iconColor: "text-blue-600",
                  value: displayRole,
                  valueColor: "text-slate-800",
                  label: "Role",
                },
                {
                  icon: Briefcase,
                  iconBg: isPlaced ? "bg-emerald-50" : "bg-amber-50",
                  iconColor: isPlaced ? "text-emerald-600" : "text-amber-600",
                  value: displayStatus,
                  valueColor: isPlaced ? "text-emerald-700" : "text-amber-700",
                  label: "Status",
                },
                {
                  icon: ShieldCheck,
                  iconBg: isVerified ? "bg-blue-50" : "bg-slate-100",
                  iconColor: isVerified ? "text-blue-600" : "text-slate-400",
                  value: isVerified ? "Verified" : "Unverified",
                  valueColor: isVerified ? "text-blue-700" : "text-slate-500",
                  label: "Account",
                },
              ].map(({ icon: Icon, iconBg, iconColor, value, valueColor, label }) => (
                <div key={label} className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className={`mb-3 grid h-8 w-8 place-items-center rounded-lg ${iconBg}`}>
                    <Icon size={14} className={iconColor} aria-hidden />
                  </div>
                  <div>
                    <div className={`text-[0.85rem] font-semibold capitalize ${valueColor}`}>{value}</div>
                    <div className="text-[0.62rem] font-semibold uppercase tracking-wider text-slate-400">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick actions */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-3.5">
                <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-slate-400">
                  Quick Actions
                </h2>
              </div>
              {[
                { icon: FileText, label: "View my applications", sub: "See all jobs you've applied to", path: "/applications" },
                { icon: Briefcase, label: "Browse job listings", sub: "Explore new opportunities", path: "/jobs" },
              ].map(({ icon: Icon, label, sub, path }) => (
                <button
                  key={path}
                  type="button"
                  onClick={() => navigate(path)}
                  className="flex w-full items-center gap-4 border-b border-slate-100 px-5 py-4 text-left transition-colors last:border-0 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                >
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100">
                    <Icon size={14} className="text-slate-500" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[0.82rem] font-semibold text-slate-800">{label}</div>
                    <div className="text-[0.72rem] text-slate-400">{sub}</div>
                  </div>
                  <ChevronRight size={15} className="shrink-0 text-slate-300" aria-hidden />
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}