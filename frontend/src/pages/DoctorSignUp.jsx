import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function DoctorSignUp() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    workingAt: "",
    specialistIn: "",
    workingLocation: "",
    password: ""
  });

  const showToast = (message, type = "info") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 2000);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      await API.post("/auth/signup/doctor", {
        name: form.name,
        phone: form.phone,
        email: form.email,
        workingAt: form.workingAt,
        specialistIn: form.specialistIn,
        workingLocation: form.workingLocation,
        password: form.password
      });

      showToast("DOCTOR signup successful", "success");
      window.setTimeout(() => {
        navigate("/doctor/login");
      }, 700);
    } catch (error) {
      showToast(error?.response?.data?.message || "Doctor signup failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(31,111,235,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(20,184,166,0.12),transparent_24%),linear-gradient(180deg,#f8fbff,#edf5ff)] px-5 py-10 text-slate-900">
      <main className="mx-auto grid w-full max-w-5xl gap-6 rounded-[28px] border border-slate-200/70 bg-white/85 p-8 shadow-[0_24px_60px_rgba(19,34,56,0.14)] backdrop-blur-xl md:grid-cols-[1fr_1.1fr]">
        <section className="space-y-4">
          <p className="inline-flex w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] text-blue-700">DOCTOR</p>
          <h1 className="m-0 text-5xl font-bold tracking-tight">Sign Up</h1>
          <p className="m-0 text-slate-600">Create your doctor profile and get access to the doctor dashboard.</p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5"
          >
            Back to landing
          </button>
        </section>

        <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-5">
          <label className="grid gap-2 font-semibold">
            Name
            <input name="name" placeholder="Enter full name" value={form.name} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
          </label>

          <label className="grid gap-2 font-semibold">
            Phone
            <input name="phone" type="tel" placeholder="Enter phone number" value={form.phone} onChange={handleChange} autoComplete="tel" required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
          </label>

          <label className="grid gap-2 font-semibold">
            Email
            <input name="email" type="email" placeholder="Enter email address" value={form.email} onChange={handleChange} autoComplete="email" required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
          </label>

          <label className="grid gap-2 font-semibold">
            Working at
            <input name="workingAt" placeholder="Hospital / PHC name" value={form.workingAt} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
          </label>

          <label className="grid gap-2 font-semibold">
            Specialist in
            <input name="specialistIn" placeholder="Specialization" value={form.specialistIn} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
          </label>

          <label className="grid gap-2 font-semibold">
            Working location
            <input name="workingLocation" placeholder="City / Block / District" value={form.workingLocation} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
          </label>

          <label className="grid gap-2 font-semibold">
            Password
            <div className="relative">
              <input name="password" type={showPassword ? "text" : "password"} placeholder="Create password" value={form.password} onChange={handleChange} autoComplete="new-password" required className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 pr-12 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 transition hover:text-slate-700"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M3 3l18 18" />
                    <path d="M10.58 10.58A2 2 0 0 0 13.42 13.42" />
                    <path d="M9.88 5.09A10.94 10.94 0 0 1 12 4c5 0 9.27 3.11 11 8-0.49 1.38-1.22 2.63-2.12 3.72" />
                    <path d="M6.61 6.61A11.06 11.06 0 0 0 1 12c1.73 4.89 6 8 11 8 1.3 0 2.56-.22 3.72-.62" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 px-6 py-3 text-base font-bold text-white shadow-[0_12px_24px_rgba(31,111,235,0.22)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </button>

          <p className="m-0 text-slate-600">
            Already have an account?{" "}
            <button type="button" className="bg-transparent p-0 font-bold text-blue-700" onClick={() => navigate("/doctor/login")}>Login</button>
          </p>
        </form>
      </main>

      {toast ? (
        <div className={`fixed bottom-5 right-5 rounded-xl px-4 py-3 text-sm font-semibold shadow-lg ${toast.type === "success" ? "bg-emerald-600 text-white" : "bg-slate-900 text-white"}`}>
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}

export default DoctorSignUp;
