import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const navItems = ["Profile", "Patients list"];

const patientRecords = [
  {
    id: "p1",
    name: "Ravi Kumar",
    age: 52,
    village: "Nandipur",
    phone: "9876543210",
    condition: "Diabetes monitoring",
    doctor: "Dr. Anita Verma",
    receipts: ["Consultation receipt", "Medicine receipt"],
    receiptDates: ["", ""],
    reports: ["Blood sugar panel", "HbA1c follow-up"],
    prescription: ["Metformin 500mg", "Diet chart review"]
  },
  {
    id: "p2",
    name: "Sita Devi",
    age: 44,
    village: "Lakshmipur",
    phone: "9988776655",
    condition: "Hypertension follow-up",
    doctor: "Dr. Rohit Sen",
    receipts: ["BP check receipt"],
    receiptDates: [""],
    reports: ["Blood pressure trend chart"],
    prescription: ["Amlodipine 5mg", "Salt-restricted diet"]
  },
  {
    id: "p3",
    name: "Mohd. Salim",
    age: 61,
    village: "Shantinagar",
    phone: "9123456780",
    condition: "Post-fever recovery",
    doctor: "Dr. Kiran Patel",
    receipts: ["Lab receipt"],
    receiptDates: [""],
    reports: ["CBC report", "Inflammation marker report"],
    prescription: ["Hydration plan", "Vitamin supplements"]
  }
];

const formatDateLabel = (value, fallback = "Date unavailable") => {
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

function AshaDashboard() {
  const navigate = useNavigate();
  const [ashaWorker, setAshaWorker] = useState(null);
  const [activeNav, setActiveNav] = useState("Patients list");
  const [detailTabByPatient, setDetailTabByPatient] = useState({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedWorker = localStorage.getItem("ashaWorker");

    if (!token || !storedWorker) {
      navigate("/login/asha", { replace: true });
      return;
    }

    try {
      setAshaWorker(JSON.parse(storedWorker));
    } catch {
      navigate("/login/asha", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("ashaWorker");
    localStorage.removeItem("patient");
    navigate("/", { replace: true });
  };

  if (!ashaWorker) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-100 px-4">
        <main className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <p className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-700">ASHA</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">Loading dashboard</h1>
          <p className="text-slate-600">Preparing ASHA worker profile...</p>
        </main>
      </div>
    );
  }

  const getActiveDetail = (patientId) => detailTabByPatient[patientId] || "doctor";

  const setDetail = (patientId, tab) => {
    setDetailTabByPatient((prev) => ({
      ...prev,
      [patientId]: tab
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <main className="min-h-screen w-full md:pl-[240px]">
        <aside className="grid min-h-screen content-start gap-4 bg-gradient-to-b from-[#14213d] to-[#0f1b38] p-6 text-slate-100 md:fixed md:inset-y-0 md:left-0 md:w-[240px] md:overflow-y-auto">
          <div>
            <p className="text-2xl font-extrabold">ASHA Panel</p>
            <h2 className="mt-1 text-sm text-slate-300">Field Monitoring</h2>
          </div>

          <nav className="grid gap-2" aria-label="ASHA navigation">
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
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white/15 text-[11px] font-bold">{item === "Profile" ? "P" : "L"}</span>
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
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">ASHA Worker Dashboard</h1>
            <button className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-sm font-bold text-white" type="button" aria-label="ASHA profile">
              {ashaWorker.name?.[0]?.toUpperCase() || "A"}
            </button>
          </header>

          {activeNav === "Profile" ? (
            <section className="mx-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:mx-8">
              <h2 className="m-0 text-2xl font-semibold">Profile</h2>
              <p className="m-0 text-slate-600">Name: {ashaWorker.name}</p>
              <p className="m-0 text-slate-600">ID: {ashaWorker.id}</p>
              <p className="m-0 text-slate-600">Service Area: {ashaWorker.serviceArea}</p>
              <p className="m-0 text-slate-600">Phone Number: {ashaWorker.phone}</p>
            </section>
          ) : (
            <section className="grid gap-3 px-4 pb-6 md:px-8">
              <h2 className="text-2xl font-semibold text-slate-900">Patients List</h2>

              {patientRecords.map((patient) => {
                const activeDetail = getActiveDetail(patient.id);
                const detailItems =
                  activeDetail === "receipts"
                    ? patient.receipts.map((item, index) => `${item} - ${formatDateLabel(patient.receiptDates?.[index])}`)
                    : activeDetail === "reports"
                      ? patient.reports
                      : activeDetail === "prescription"
                        ? patient.prescription
                        : [patient.doctor];

                return (
                  <article className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={patient.id}>
                    <div className="grid gap-1 md:grid-cols-2">
                      <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Name:</span> {patient.name}</p>
                      <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Age:</span> {patient.age}</p>
                      <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Village:</span> {patient.village}</p>
                      <p className="m-0 text-sm text-slate-700"><span className="font-semibold text-slate-900">Phone:</span> {patient.phone}</p>
                      <p className="m-0 text-sm text-slate-700 md:col-span-2"><span className="font-semibold text-slate-900">Current condition:</span> {patient.condition}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50" onClick={() => setDetail(patient.id, "receipts")} type="button">Receipts</button>
                      <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50" onClick={() => setDetail(patient.id, "reports")} type="button">Reports</button>
                      <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50" onClick={() => setDetail(patient.id, "prescription")} type="button">Prescription</button>
                      <button className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100" onClick={() => setDetail(patient.id, "doctor")} type="button">Current Doctor</button>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                      <p className="m-0 mb-1 text-xs font-bold uppercase tracking-wide text-slate-500">
                        {activeDetail === "doctor" ? "Treating doctor" : activeDetail}
                      </p>
                      <ul className="m-0 grid list-disc gap-1 pl-5 text-sm text-slate-700">
                        {detailItems.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </section>
      </main>
    </div>
  );
}

export default AshaDashboard;