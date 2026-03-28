import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/axios";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const EMPLOYMENT_STATUS_OPTIONS = ["Job Seeking", "Placed"];
const MAX_DESCRIPTION_LENGTH = 1000;
const MAX_QUALIFICATION_LENGTH = 200;
const MAX_NAME_LENGTH = 100;


function Field({ label, hint, error, children }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <Label className="text-[0.75rem] font-semibold text-slate-600">{label}</Label>
        {hint && <span className="text-[0.7rem] text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <p className="text-[0.72rem] font-medium text-red-500">{error}</p>
      )}
    </div>
  );
}


export function EditProfilePage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    qualification: "",
    EmploymentStatus: "Job Seeking",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fetchError, setFetchError] = useState(null);


  const loadProfile = useCallback(async (signal) => {
    setLoading(true);
    setFetchError(null);
    try {
      const response = await apiClient.get("/user/getProfile", { signal });
      if (!response?.data?.user) throw new Error("Invalid response from server");
      const { name, description, qualification, EmploymentStatus } = response.data.user;
      setForm({
        name:             name             ?? "",
        description:      description      ?? "",
        qualification:    qualification    ?? "",
        EmploymentStatus: EmploymentStatus ?? "Job Seeking",
      });
    } catch (err) {
      if (err?.name === "CanceledError" || err?.name === "AbortError") return;
      setFetchError(err?.response?.data?.message || err?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProfile(controller.signal);
    return () => controller.abort();
  }, [loadProfile]);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (form.name.trim().length > MAX_NAME_LENGTH) {
      newErrors.name = `Name must not exceed ${MAX_NAME_LENGTH} characters`;
    }

    if (form.description.length > MAX_DESCRIPTION_LENGTH) {
      newErrors.description = `Description must not exceed ${MAX_DESCRIPTION_LENGTH} characters`;
    }

    if (form.qualification.length > MAX_QUALIFICATION_LENGTH) {
      newErrors.qualification = `Qualification must not exceed ${MAX_QUALIFICATION_LENGTH} characters`;
    }

    if (!EMPLOYMENT_STATUS_OPTIONS.includes(form.EmploymentStatus)) {
      newErrors.EmploymentStatus = "Invalid employment status";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;


    const payload = {
      name:             form.name.trim(),
      description:      form.description.trim(),
      qualification:    form.qualification.trim(),
      EmploymentStatus: form.EmploymentStatus,
    };

    setSaving(true);
    try {
      const response = await apiClient.put("/user/editProfile", payload);
      toast.success(response.data?.message || "Profile updated successfully");
      navigate("/profile");
    } catch (err) {
      // Handle server-side validation errors
      const serverErrors = err?.response?.data?.errors;
      if (Array.isArray(serverErrors) && serverErrors.length > 0) {
        const mapped = {};
        serverErrors.forEach(({ field, message }) => {
          if (field) mapped[field] = message;
        });
        setErrors(mapped);
        toast.error("Please fix the errors below");
      } else {
        toast.error(err?.response?.data?.message || "Failed to update profile");
      }
    } finally {
      setSaving(false);
    }
  };

 
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f8f9fb] [font-family:'DM_Sans',sans-serif]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
          <span className="text-[0.82rem] text-slate-400">Loading your profile...</span>
        </div>
      </div>
    );
  }

  
  if (fetchError) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#f8f9fb] [font-family:'DM_Sans',sans-serif]">
        <div className="rounded-xl border border-red-100 bg-red-50 px-6 py-5 text-center">
          <p className="text-[0.875rem] font-semibold text-red-600">{fetchError}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => loadProfile()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-[0.8rem] font-semibold text-white hover:bg-blue-700"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="flex items-center gap-1.5 text-[0.8rem] font-medium text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft size={13} aria-hidden /> Go back
          </button>
        </div>
      </div>
    );
  }

  
  return (
    <div className="min-h-screen bg-[#f8f9fb] py-10 [font-family:'DM_Sans',sans-serif]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">

        
        <div className="mb-7 flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Go back to profile"
          >
            <ArrowLeft size={15} aria-hidden />
          </button>
          <div>
            <h1 className="text-[1.25rem] font-bold tracking-[-0.02em] text-slate-900 [font-family:'Syne',sans-serif]">
              Edit Profile
            </h1>
            <p className="mt-0.5 text-[0.78rem] text-slate-500">
              Changes are saved immediately after submitting.
            </p>
          </div>
        </div>

        
        <form
          onSubmit={handleSubmit}
          noValidate
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
      
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-slate-400">
              Basic Information
            </h2>
          </div>
          <div className="space-y-5 px-6 py-5">

            
            <Field
              label="Full Name"
              hint={`${form.name.length} / ${MAX_NAME_LENGTH}`}
              error={errors.name}
            >
              <Input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                maxLength={MAX_NAME_LENGTH}
                placeholder="Your full name"
                autoComplete="name"
                aria-describedby={errors.name ? "name-error" : undefined}
                className={`rounded-lg border-slate-200 bg-white text-[0.875rem] text-slate-800 placeholder:text-slate-300 shadow-sm focus-visible:ring-1 focus-visible:ring-blue-400 focus-visible:ring-offset-0 ${
                  errors.name ? "border-red-300 focus-visible:ring-red-400" : ""
                }`}
              />
            </Field>

            <Field
              label="Bio"
              hint={`${form.description.length} / ${MAX_DESCRIPTION_LENGTH}`}
              error={errors.description}
            >
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                maxLength={MAX_DESCRIPTION_LENGTH}
                rows={4}
                placeholder="Write a short bio about yourself..."
                aria-describedby={errors.description ? "description-error" : undefined}
                className={`w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-[0.875rem] text-slate-800 placeholder:text-slate-300 shadow-sm transition-colors focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 ${
                  errors.description ? "border-red-300 focus:ring-red-400" : ""
                }`}
              />
            </Field>

          </div>

          
          <div className="border-b border-t border-slate-100 px-6 py-4">
            <h2 className="text-[0.62rem] font-bold uppercase tracking-[0.1em] text-slate-400">
              Professional Information
            </h2>
          </div>
          <div className="space-y-5 px-6 py-5">

 
            <Field
              label="Qualification"
              hint={`${form.qualification.length} / ${MAX_QUALIFICATION_LENGTH}`}
              error={errors.qualification}
            >
              <Input
                id="qualification"
                name="qualification"
                type="text"
                value={form.qualification}
                onChange={handleChange}
                maxLength={MAX_QUALIFICATION_LENGTH}
                placeholder="e.g. B.Tech Computer Science, MBA..."
                aria-describedby={errors.qualification ? "qualification-error" : undefined}
                className={`rounded-lg border-slate-200 bg-white text-[0.875rem] text-slate-800 placeholder:text-slate-300 shadow-sm focus-visible:ring-1 focus-visible:ring-blue-400 focus-visible:ring-offset-0 ${
                  errors.qualification ? "border-red-300 focus-visible:ring-red-400" : ""
                }`}
              />
            </Field>

            
            <Field label="Employment Status" error={errors.EmploymentStatus}>
              <div className="grid grid-cols-2 gap-2">
                {EMPLOYMENT_STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, EmploymentStatus: status }));
                      if (errors.EmploymentStatus) {
                        setErrors((prev) => ({ ...prev, EmploymentStatus: undefined }));
                      }
                    }}
                    className={`rounded-lg border py-2.5 text-[0.8rem] font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                      form.EmploymentStatus === status
                        ? "border-blue-200 bg-blue-50 text-blue-700 shadow-[0_0_0_1px_rgba(37,99,235,0.15)]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </Field>

          </div>

        
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="text-[0.8rem] font-medium text-slate-500 hover:text-slate-700 focus:outline-none"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-[0.8rem] font-semibold text-white shadow-[0_1px_3px_rgba(37,99,235,0.3)] transition-all hover:bg-blue-700 hover:shadow-[0_2px_8px_rgba(37,99,235,0.35)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 size={14} className="animate-spin" aria-hidden />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={14} aria-hidden />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}