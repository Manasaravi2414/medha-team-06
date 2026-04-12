import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  const activeRole = role || "patient";
  const isPatientRole = activeRole === "patient";
  const isAshaRole = activeRole === "asha";
  const isSupportedRole = isPatientRole || isAshaRole;

  const [phone, setPhone] = useState("");
  const [ashaId, setAshaId] = useState("");
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showToast = (message, type = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    if (!isSupportedRole) {
      showToast("Only patient and ASHA authentication are available on this page.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = isPatientRole
        ? await API.postWithFallback([`/auth/login/${activeRole}`, "/auth/login"], {
            phone
          })
        : await API.post(`/auth/login/${activeRole}`, {
            ashaId
          });

      localStorage.setItem("token", res.data.token);
      if (isPatientRole) {
        localStorage.setItem("patient", JSON.stringify(res.data.patient));
        localStorage.removeItem("ashaWorker");
        localStorage.removeItem("doctor");
      } else {
        localStorage.setItem("ashaWorker", JSON.stringify(res.data.ashaWorker));
        localStorage.removeItem("patient");
        localStorage.removeItem("doctor");
      }

      showToast(`${activeRole.toUpperCase()} login successful`, "success");
      setTimeout(() => {
        navigate(isPatientRole ? "/patient/dashboard" : "/asha/dashboard", { replace: true });
      }, 600);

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
        <h1 className="m-0 text-5xl font-bold tracking-tight">Login</h1>
        <p className="m-0 text-slate-600">
          {isAshaRole
            ? "Access ASHA portal with your 6-digit admin ID."
            : "Access the patient portal with your phone number."}
        </p>

        <form className="grid gap-3" onSubmit={submitHandler}>
          {isPatientRole ? (
            <label className="grid gap-2 font-semibold">
              Phone
              <input
                type="tel"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                required
                disabled={!isSupportedRole}
                className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </label>
          ) : null}

          {isAshaRole ? (
            <label className="grid gap-2 font-semibold">
              ASHA Worker ID
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="Enter 6-digit ID"
                value={ashaId}
                onChange={(e) => setAshaId(e.target.value.replace(/\D/g, "").slice(0, 6))}
                required
                disabled={!isSupportedRole}
                className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </label>
          ) : null}

          <button
            className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 px-5 py-3 font-bold text-white shadow-[0_16px_32px_rgba(31,111,235,0.24)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
            type="submit"
            disabled={!isSupportedRole || isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>

        {isPatientRole ? (
          <p className="m-0 text-slate-600">
            Don’t have an account?{" "}
            <button type="button" className="bg-transparent p-0 font-bold text-blue-700" onClick={() => navigate(`/signup/${activeRole}`)}>
              Signup
            </button>
          </p>
        ) : null}

        {isAshaRole ? <p className="m-0 text-slate-500">ASHA IDs are issued by admin.</p> : null}
      </main>
    </div>
  );
}

export default Login;