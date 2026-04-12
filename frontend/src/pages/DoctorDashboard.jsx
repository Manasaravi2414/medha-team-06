import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const navItems = ["Overview", "Patients", "Reports", "Prescriptions"];

const patients = [
  {
    id: "pt-101",
    name: "Ravi Kumar",
    symptoms: "Fatigue, thirst",
    lastReport: "Sugar panel reviewed",
    nextFollowUpAt: ""
  },
  {
    id: "pt-102",
    name: "Sita Devi",
    symptoms: "Headache, BP fluctuation",
    lastReport: "BP trend chart pending",
    nextFollowUpAt: ""
  },
  {
    id: "pt-103",
    name: "Mohd. Salim",
    symptoms: "Low appetite post fever",
    lastReport: "CBC improved",
    nextFollowUpAt: ""
  }
];

const formatDateLabel = (value, fallback = "Not scheduled") => {
  if (!value) {
    return fallback;
  }

  const parsedDate = new Date(value);
  if (Number.isNaN(parsedDate.getTime())) {
    return fallback;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

function DoctorDashboard() {
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [activeNav, setActiveNav] = useState("Overview");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedDoctor = localStorage.getItem("doctor");

    if (!token || !storedDoctor) {
      navigate("/doctor/login", { replace: true });
      return;
    }

    try {
      setDoctor(JSON.parse(storedDoctor));
    } catch {
      navigate("/doctor/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("doctor");
    navigate("/", { replace: true });
  };

  if (!doctor) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-100 px-4">
        <main className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <p className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700">Doctor</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">Loading dashboard</h1>
          <p className="text-slate-600">Preparing doctor workspace...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="min-h-screen w-full md:pl-[240px]">
        <aside className="grid min-h-screen content-start gap-4 bg-gradient-to-b from-[#14213d] to-[#0f1b38] p-6 text-slate-100 md:fixed md:inset-y-0 md:left-0 md:w-[240px] md:overflow-y-auto">
          <div>
            <p className="text-2xl font-extrabold">Doctor Panel</p>
            <h2 className="mt-1 text-sm text-slate-300">Clinical Workspace</h2>
          </div>

          <nav className="grid gap-2" aria-label="Doctor navigation">
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                className={
                  activeNav === item
                    ? "flex items-center gap-2 rounded-lg border border-blue-300/40 bg-blue-500 px-3 py-2 text-left font-medium text-white"
                    : "flex items-center gap-2 rounded-lg border border-transparent px-3 py-2 text-left font-medium text-slate-100/90 transition hover:bg-white/10"
                }
                onClick={() => setActiveNav(item)}
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white/15 text-[11px] font-bold">{item[0]}</span>
                <span>{item}</span>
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
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Doctor Dashboard</h1>
            <button className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-sm font-bold text-white" type="button" aria-label="Doctor profile">
              {doctor.name?.[0]?.toUpperCase() || "D"}
            </button>
          </header>

          <section className="mx-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:mx-8">
            <h2 className="m-0 text-2xl font-semibold">Welcome, Dr. {doctor.name}</h2>
            <p className="m-0 text-slate-600">Working at: {doctor.workingAt}</p>
            <p className="m-0 text-slate-600">Specialist in: {doctor.specialistIn}</p>
            <p className="m-0 text-slate-600">Working location: {doctor.workingLocation}</p>
            <p className="m-0 text-slate-600">Phone: {doctor.phone}</p>
          </section>

          <section className="grid gap-3 px-4 pb-6 md:px-8">
            <h2 className="text-2xl font-semibold text-slate-900">Assigned Patients</h2>
            {patients.map((patient) => (
              <article className="grid gap-2 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={patient.id}>
                <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Name:</span> {patient.name}</p>
                <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Symptoms:</span> {patient.symptoms}</p>
                <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Last report:</span> {patient.lastReport}</p>
                <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Next follow-up:</span> {formatDateLabel(patient.nextFollowUpAt || patient.nextFollowUpDate)}</p>
              </article>
            ))}
          </section>
        </section>
      </main>
    </div>
  );
}

export default DoctorDashboard;
