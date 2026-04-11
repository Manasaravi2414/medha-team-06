import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  const patientActions = [
    {
      label: "Patient Login",
      action: () => navigate("/login/patient"),
      variant: "primary"
    },
    {
      label: "Patient Signup",
      action: () => navigate("/signup/patient"),
      variant: "secondary"
    }
  ];

  const comingSoonRoles = ["Doctor", "ASHA Worker"];

  return (
    <div className="app-shell">
      <main className="landing-page">
        <section className="hero-card">
          <div className="hero-badge">SwasthyaNet AI</div>
          <h1>Care access built for patients first.</h1>
          <p>
            Start with the patient flow. Doctor and ASHA dashboards are planned, but the
            current backend supports patient authentication only.
          </p>

          <div className="button-row">
            {patientActions.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`action-button ${item.variant}`}
                onClick={item.action}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="roles-grid" aria-label="Available roles">
          <article className="role-card active">
            <span>Patient</span>
            <h2>Available now</h2>
            <p>Use this flow to create an account and sign in.</p>
          </article>

          {comingSoonRoles.map((role) => (
            <article className="role-card" key={role}>
              <span>{role}</span>
              <h2>Coming soon</h2>
              <p>This role is not wired to authentication yet.</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Landing;