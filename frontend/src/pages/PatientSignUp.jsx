import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const { role } = useParams();
  const navigate = useNavigate();
  const activeRole = role || "patient";
  const isPatientRole = activeRole === "patient";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    age: ""
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setError("");

    if (!isPatientRole) {
      setError("Only patient signup is available right now.");
      return;
    }

    try {
      setIsSubmitting(true);

      await API.postWithFallback([`/auth/signup/${activeRole}`, "/auth/signup"], {
        ...form,
        age: Number(form.age)
      });

      alert(`${activeRole} signup successful`);

      navigate(`/login/${activeRole}`);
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
        <h1>Signup</h1>
        <p className="auth-copy">Create your patient account to get started.</p>

        {!isPatientRole ? (
          <div className="notice-box">
            Only patient signup is available right now. Return to the landing page to continue.
          </div>
        ) : null}

        <form className="auth-form" onSubmit={submitHandler}>
          <label>
            Name
            <input name="name" placeholder="Enter full name" value={form.name} onChange={handleChange} required disabled={!isPatientRole} />
          </label>

          <label>
            Phone
            <input name="phone" type="tel" placeholder="Enter phone number" value={form.phone} onChange={handleChange} autoComplete="tel" required disabled={!isPatientRole} />
          </label>

          <label>
            Address
            <input name="address" placeholder="Enter address" value={form.address} onChange={handleChange} required disabled={!isPatientRole} />
          </label>

          <label>
            Age
            <input name="age" type="number" min="0" placeholder="Enter age" value={form.age} onChange={handleChange} required disabled={!isPatientRole} />
          </label>

          {error ? <div className="error-box">{error}</div> : null}

          <button className="action-button primary" type="submit" disabled={!isPatientRole || isSubmitting}>
            {isSubmitting ? "Creating account..." : "Signup"}
          </button>
        </form>

        <p className="auth-link-row">
          Already have an account?{" "}
          <button type="button" className="text-button" onClick={() => navigate(`/login/${activeRole}`)}>
            Login
          </button>
        </p>
      </main>
    </div>
  );
}

export default Signup;