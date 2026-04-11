import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const quickStats = [
  {
    label: "Health status",
    value: "Stable",
    detail: "No urgent alerts detected in the latest record."
  },
  {
    label: "Risk score",
    value: "Low",
    detail: "Patient monitoring is active and ready for future ML scoring."
  },
  {
    label: "Next check-in",
    value: "Today 6:30 PM",
    detail: "Follow-up reminder is queued for the evening."
  }
];

const careCards = [
  {
    title: "Symptom check",
    text: "Track symptoms before they become urgent and share updates with the care team."
  },
  {
    title: "Emergency access",
    text: "Keep emergency guidance ready for fast escalation when needed."
  },
  {
    title: "Reports",
    text: "Review your visit history, prescriptions, and follow-up notes in one place."
  }
];

function PatientDashboard() {
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedPatient = localStorage.getItem("patient");

    if (!token || !storedPatient) {
      navigate("/login/patient", { replace: true });
      return;
    }

    try {
      setPatient(JSON.parse(storedPatient));
    } catch {
      navigate("/login/patient", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("patient");
    navigate("/login/patient", { replace: true });
  };

  if (!patient) {
    return (
      <div className="app-shell">
        <main className="auth-card dashboard-loading-card">
          <p className="auth-kicker">Patient</p>
          <h1>Loading dashboard</h1>
          <p className="auth-copy">Preparing your care summary...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell dashboard-shell">
      <main className="dashboard-page">
        <section className="dashboard-hero">
          <div>
            <p className="auth-kicker">Patient dashboard</p>
            <h1>Welcome back, {patient.name || "Patient"}.</h1>
            <p className="auth-copy">
              Your health snapshot is ready. Use this space to review care updates, reports, and follow-up actions.
            </p>
          </div>

          <div className="dashboard-profile-card">
            <h2>Profile</h2>
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{patient.name || "-"}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>{patient.phone || "-"}</dd>
              </div>
              <div>
                <dt>Age</dt>
                <dd>{patient.age ?? "-"}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{patient.address || "-"}</dd>
              </div>
            </dl>

            <button type="button" className="action-button secondary dashboard-logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </section>

        <section className="dashboard-grid">
          {quickStats.map((item) => (
            <article className="dashboard-stat-card" key={item.label}>
              <span>{item.label}</span>
              <h2>{item.value}</h2>
              <p>{item.detail}</p>
            </article>
          ))}
        </section>

        <section className="dashboard-content-grid">
          <article className="dashboard-panel dashboard-panel-accent">
            <p className="panel-label">Care plan</p>
            <h2>Today’s actions</h2>
            <ul className="dashboard-list">
              <li>Confirm symptoms before the evening check-in.</li>
              <li>Keep your phone available for follow-up calls.</li>
              <li>Review reports when they are uploaded by the care team.</li>
            </ul>
          </article>

          <article className="dashboard-panel">
            <p className="panel-label">Support</p>
            <h2>Care shortcuts</h2>
            <div className="dashboard-actions">
              {careCards.map((card) => (
                <div className="dashboard-mini-card" key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default PatientDashboard;