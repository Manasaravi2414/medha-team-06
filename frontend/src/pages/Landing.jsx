import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  const quickActions = [
    {
      label: "Patient Login",
      action: () => navigate("/login/patient"),
      variant: "primary"
    },
    {
      label: "Patient Signup",
      action: () => navigate("/signup/patient"),
      variant: "secondary"
    },
    {
      label: "ASHA Portal",
      action: () => navigate("/asha/dashboard"),
      variant: "secondary"
    },
    {
      label: "Doctor Login",
      action: () => navigate("/doctor/login"),
      variant: "secondary"
    },
    {
      label: "Doctor Signup",
      action: () => navigate("/doctor/signup"),
      variant: "secondary"
    }
  ];

  const roleCards = [
    {
      role: "Patient",
      status: "Available now",
      description: "Use this flow to create an account and sign in.",
      featured: true
    },
    {
      role: "Doctor",
      status: "Available now",
      description: "Login or signup to access the doctor dashboard.",
      featured: false
    },
    {
      role: "ASHA Worker",
      status: "Available now",
      description: "Use your admin-issued ID to enter the ASHA portal.",
      featured: false
    }
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(31,111,235,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(20,184,166,0.12),transparent_24%),linear-gradient(180deg,#f8fbff,#edf5ff)] px-5 py-8 text-slate-900">
      <main className="mx-auto grid w-full max-w-6xl gap-6">
        <nav className="flex justify-end gap-3">
          <button
            type="button"
            className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_24px_rgba(31,111,235,0.22)] transition hover:-translate-y-0.5"
            onClick={() => navigate("/login/patient")}
          >
            Login
          </button>
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-900 transition hover:-translate-y-0.5"
            onClick={() => navigate("/signup/patient")}
          >
            Sign Up
          </button>
        </nav>

        <section className="grid gap-5 rounded-[28px] border border-slate-200/70 bg-white/85 p-8 shadow-[0_24px_60px_rgba(19,34,56,0.14)] backdrop-blur-xl">
          <div className="inline-flex w-fit items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] text-blue-700">SwasthyaNet AI</div>
          <h1 className="m-0 text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em]">Care access built for patients first.</h1>
          <p className="m-0 max-w-3xl leading-7 text-slate-600">
            Start with patient, doctor, or ASHA workflows from one place.
          </p>

          <div className="flex flex-wrap gap-3">
            {quickActions.map((item) => (
              <button
                key={item.label}
                type="button"
                className={
                  item.variant === "primary"
                    ? "rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 px-5 py-3 font-bold text-white shadow-[0_16px_32px_rgba(31,111,235,0.24)] transition hover:-translate-y-0.5"
                    : "rounded-xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-900 transition hover:-translate-y-0.5"
                }
                onClick={item.action}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3" aria-label="Available roles">
          {roleCards.map((item) => (
            <article
              className={`grid min-h-[180px] gap-2 rounded-2xl border border-slate-200 p-6 shadow-[0_24px_60px_rgba(19,34,56,0.14)] backdrop-blur-xl ${item.featured ? "bg-gradient-to-b from-blue-100/70 to-white/90" : "bg-white/85"}`}
              key={item.role}
            >
              <span className="inline-flex w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] text-blue-700">{item.role}</span>
              <h2 className="m-0 text-lg font-semibold">{item.status}</h2>
              <p className="m-0 text-slate-600">{item.description}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Landing;