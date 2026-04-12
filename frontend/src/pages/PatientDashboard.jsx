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
    value: "Not scheduled",
    detail: "Follow-up reminder will appear once scheduled."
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

const navItems = [
  { name: "Dashboard", icon: "D" },
  { name: "Profile", icon: "P" },
  { name: "Reports", icon: "R" },
  { name: "Receipts", icon: "$" },
  { name: "Prescription", icon: "Rx" }
];

const statIcons = {
  "Health status": "OK",
  "Risk score": "RS",
  "Next check-in": "TM"
};

function PatientDashboard() {
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [notificationCount] = useState(1);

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

  const patientName = patient?.name || "Patient";
  const patientInitials = patientName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const formatDateTime = (value, fallback = "Not scheduled") => {
    if (!value) {
      return fallback;
    }

    const parsedDate = new Date(value);
    if (Number.isNaN(parsedDate.getTime())) {
      return fallback;
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const nextCheckInDisplay = formatDateTime(
    patient?.nextCheckInAt || patient?.nextAppointmentAt || patient?.nextFollowUpAt || patient?.nextVisitAt,
    "Not scheduled"
  );

  const quickStatsWithData = quickStats.map((item) => {
    if (item.label !== "Next check-in") {
      return item;
    }

    return {
      ...item,
      value: nextCheckInDisplay
    };
  });

  const renderSectionContent = () => {
    if (!patient) {
      return null;
    }

    if (activeSection === "Profile") {
      return (
        <section className="mx-4 grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:mx-8">
          <h2 className="m-0 text-2xl font-semibold">Profile</h2>
          <dl className="m-0 grid gap-3">
            <div className="grid gap-1">
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Name</dt>
              <dd className="m-0 font-medium text-slate-900">{patient.name || "-"}</dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Phone</dt>
              <dd className="m-0 font-medium text-slate-900">{patient.phone || "-"}</dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Age</dt>
              <dd className="m-0 font-medium text-slate-900">{patient.age ?? "-"}</dd>
            </div>
            <div className="grid gap-1">
              <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">Address</dt>
              <dd className="m-0 font-medium text-slate-900">{patient.address || "-"}</dd>
            </div>
          </dl>
        </section>
      );
    }

    if (activeSection === "Reports") {
      return (
        <section className="mx-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:mx-8">
          <h2 className="m-0 text-2xl font-semibold">Reports</h2>
          <p className="m-0 text-slate-600">Lab reports and doctor notes will appear here once uploaded.</p>
        </section>
      );
    }

    if (activeSection === "Receipts") {
      return (
        <section className="mx-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:mx-8">
          <h2 className="m-0 text-2xl font-semibold">Receipts</h2>
          <p className="m-0 text-slate-600">Consultation and medicine receipts are not available yet.</p>
        </section>
      );
    }

    if (activeSection === "Prescription") {
      return (
        <section className="mx-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:mx-8">
          <h2 className="m-0 text-2xl font-semibold">Prescription</h2>
          <p className="m-0 text-slate-600">Current and past prescriptions will be listed in this section.</p>
        </section>
      );
    }

    return (
      <>
        <section className="grid gap-3 px-4 md:px-8">
          {quickStatsWithData.map((item) => (
            <article className="grid gap-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={item.label}>
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-blue-100 text-[10px] font-bold text-blue-700">{statIcons[item.label] || "--"}</span>
                <span className="text-sm font-semibold text-slate-700">{item.label}</span>
              </div>
              <h2 className="m-0 text-4xl font-bold tracking-tight text-slate-900">{item.value}</h2>
              <p className="m-0 text-slate-600">{item.detail}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-3 px-4 pb-6 md:px-8">
          <article className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="m-0 text-xs font-bold uppercase tracking-wide text-slate-500">Care plan</p>
            <h2 className="m-0 text-2xl font-semibold">Today's actions</h2>
            <ul className="m-0 grid list-disc gap-2 pl-5 text-slate-600">
              <li>Confirm symptoms before the evening check-in.</li>
              <li>Keep your phone available for follow-up calls.</li>
              <li>Review reports when they are uploaded by the care team.</li>
            </ul>
          </article>

          <article className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="m-0 text-xs font-bold uppercase tracking-wide text-slate-500">Support</p>
            <h2 className="m-0 text-2xl font-semibold">Care shortcuts</h2>
            <div className="grid gap-3">
              {careCards.map((card) => (
                <div className="grid gap-1 rounded-lg border border-slate-200 bg-slate-50 p-4" key={card.title}>
                  <h3 className="m-0 text-lg font-semibold">{card.title}</h3>
                  <p className="m-0 text-slate-600">{card.text}</p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </>
    );
  };

  if (!patient) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-100 px-4">
        <main className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <p className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700">Patient</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">Loading dashboard</h1>
          <p className="text-slate-600">Preparing your care summary...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="min-h-screen w-full md:pl-[240px]">
        <aside className="grid min-h-screen content-start gap-4 bg-gradient-to-b from-[#14213d] to-[#0f1b38] p-6 text-slate-100 md:fixed md:inset-y-0 md:left-0 md:w-[240px] md:overflow-y-auto">
          <div>
            <p className="text-2xl font-extrabold">Patient Panel</p>
            <h2 className="mt-1 text-sm text-slate-300">Healthcare Dashboard</h2>
          </div>

          <nav className="grid gap-2" aria-label="Patient dashboard navigation">
            {navItems.map((item) => (
              <button
                key={item.name}
                type="button"
                className={
                  activeSection === item.name
                    ? "flex items-center gap-2 rounded-lg border border-blue-300/40 bg-blue-500 px-3 py-2 text-left font-medium text-white"
                    : "flex items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-left font-medium text-slate-100/90 transition hover:bg-white/10"
                }
                onClick={() => setActiveSection(item.name)}
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white/15 text-[11px] font-bold">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </nav>

          <button type="button" className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-left font-medium text-red-400 transition hover:bg-white/10" onClick={handleLogout}>
            <span className="grid h-6 w-6 place-items-center rounded-md bg-white/10 text-[11px] font-bold">-&gt;</span>
            <span>Logout</span>
          </button>
        </aside>

        <section className="grid min-h-screen content-start gap-4 bg-[#f4f6fb]">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 md:px-8">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">Patient Dashboard</h1>
            </div>

            <div className="flex items-center gap-3">
              <button type="button" className="relative grid h-10 w-10 place-items-center rounded-lg" aria-label="Notifications">
                <span className="text-lg text-slate-500">!</span>
                <span className="absolute right-1 top-1 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">{notificationCount}</span>
              </button>

              <button type="button" className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-sm font-bold text-white" aria-label="Patient profile">
                <span>{patientInitials || "P"}</span>
              </button>
            </div>
          </header>

          <section className="px-4 pt-2 md:px-8">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900">Welcome back, {patientName}.</h2>
            <p className="mt-1 text-slate-500">Here's the overview of your health status and upcoming appointments.</p>
          </section>

          {renderSectionContent()}
        </section>
      </main>
    </div>
  );
}

export default PatientDashboard;