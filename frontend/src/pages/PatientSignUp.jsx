import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const { role } = useParams();
  const navigate = useNavigate();
  const activeRole = role || "patient";
  const isPatientRole = activeRole === "patient";
  const isSupportedSignup = isPatientRole;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    age: "",
    workingAt: "",
    specialistIn: "",
    workingLocation: "",
    password: ""
  });
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showToast = (message, type = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!isSupportedSignup) {
      showToast("Only patient signup is available on this page.");
      return;
    }

    try {
      setIsSubmitting(true);

      await API.postWithFallback([`/auth/signup/${activeRole}`, "/auth/signup"], {
        name: form.name,
        phone: form.phone,
        address: form.address,
        age: Number(form.age)
      });

      showToast(`${activeRole.toUpperCase()} signup successful`, "success");
      setTimeout(() => {
        navigate(`/login/${activeRole}`);
      }, 2000);
    } catch (err) {
      showToast(err.response?.data?.message || err.message || "Error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top_left,rgba(31,111,235,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(20,184,166,0.12),transparent_24%),linear-gradient(180deg,#f8fbff,#edf5ff)] px-5 py-8 text-slate-900">
      {toast ? (
        <div className={`fixed right-5 top-5 z-50 rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-lg ${toast.type === "success" ? "bg-emerald-600" : "bg-rose-600"}`}>
          {toast.message}
        </div>
      ) : null}

      <main className="grid w-full max-w-xl gap-4 rounded-[28px] border border-slate-200 bg-white/85 p-8 shadow-[0_24px_60px_rgba(19,34,56,0.14)] backdrop-blur-xl">
        <p className="inline-flex w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] text-blue-700">{activeRole.toUpperCase()}</p>
        <h1 className="m-0 text-5xl font-bold tracking-tight">Signup</h1>
        <p className="m-0 text-slate-600">Create your patient account to get started.</p>

        <form className="grid gap-3" onSubmit={submitHandler}>
          <label className="grid gap-2 font-semibold">
            Name
            <input name="name" placeholder="Enter full name" value={form.name} onChange={handleChange} required disabled={!isSupportedSignup} className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60" />
          </label>

          <label className="grid gap-2 font-semibold">
            Phone
            <input name="phone" type="tel" placeholder="Enter phone number" value={form.phone} onChange={handleChange} autoComplete="tel" required disabled={!isSupportedSignup} className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60" />
          </label>

          <label className="grid gap-2 font-semibold">
            Address
            <input name="address" placeholder="Enter address" value={form.address} onChange={handleChange} required disabled={!isSupportedSignup} className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60" />
          </label>

          <label className="grid gap-2 font-semibold">
            Age
            <input name="age" type="number" min="0" placeholder="Enter age" value={form.age} onChange={handleChange} required disabled={!isSupportedSignup} className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60" />
          </label>

          <button
            className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 px-5 py-3 font-bold text-white shadow-[0_16px_32px_rgba(31,111,235,0.24)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
            type="submit"
            disabled={!isSupportedSignup || isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Signup"}
          </button>
        </form>

        <p className="m-0 text-slate-600">
          Already have an account?{" "}
          <button type="button" className="bg-transparent p-0 font-bold text-blue-700" onClick={() => navigate(`/login/${activeRole}`)}>
            Login
          </button>
        </p>
      </main>
    </div>
  );
}

export default Signup;