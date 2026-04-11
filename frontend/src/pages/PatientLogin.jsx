import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function Login() {
  const { role } = useParams();
  const navigate = useNavigate();
  const activeRole = role || "patient";
  const isPatientRole = activeRole === "patient";

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitHandler = async (event) => {
    event.preventDefault();
    setError("");

    if (!isPatientRole) {
      setError("Only patient authentication is available right now.");
      return;
    }

    try {
      setIsSubmitting(true);

      const res = await API.postWithFallback([`/auth/login/${activeRole}`, "/auth/login"], {
        phone
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("patient", JSON.stringify(res.data.patient));
      alert(`${activeRole} login successful`);
      navigate("/patient/dashboard", { replace: true });

    } catch (err) {
      setError(err.response?.data?.message || err.message || "Error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <main className="auth-card">
        <p className="auth-kicker">{activeRole.toUpperCase()}</p>
        <h1>Login</h1>
        <p className="auth-copy">Access the patient portal with your phone number.</p>

        {!isPatientRole ? (
          <div className="notice-box">
            Only patient login is available right now. Return to the landing page to continue.
          </div>
        ) : null}

        <form className="auth-form" onSubmit={submitHandler}>
          <label>
            Phone
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              required
              disabled={!isPatientRole}
            />
          </label>

          {error ? <div className="error-box">{error}</div> : null}

          <button className="action-button primary" type="submit" disabled={!isPatientRole || isSubmitting}>
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="auth-link-row">
          Don’t have an account?{" "}
          <button type="button" className="text-button" onClick={() => navigate(`/signup/${activeRole}`)}>
            Signup
          </button>
        </p>
      </main>
    </div>
  );
}

export default Login;