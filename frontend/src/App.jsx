import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import AshaDashboard from "./pages/AshaDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorSignUp from "./pages/DoctorSignUp";
import PatientDashboard from "./pages/PatientDashboard";
import Login from "./pages/PatientLogin";
import Signup from "./pages/PatientSignUp";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/asha/dashboard" element={<AshaDashboard />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/signup" element={<DoctorSignUp />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/signup/:role" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;