import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Landing from "./pages/Landing";
import PatientDashboard from "./pages/PatientDashboard";
import Login from "./pages/PatientLogin";
import Signup from "./pages/PatientSignUp";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/signup/:role" element={<Signup />} />
      </Routes>
    </Router>
  );
}

export default App;