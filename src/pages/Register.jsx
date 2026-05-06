import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();
  
  const [user, setUser] = useState({
    ename: "",
    email: "",
    pass: "",
    confirmPass: ""
  });
  
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = user.ename.trim();
    const email = user.email.trim().toLowerCase();
    const pass = user.pass;

    // Validation Logic
    if (name.length < 3) return setError("Name must be at least 3 characters");
    if (pass.length < 4) return setError("Password must be at least 4 characters");
    if (pass !== user.confirmPass) return setError("Passwords do not match");

    // LocalStorage Logic
    const users = JSON.parse(localStorage.getItem("User") || "[]");
    if (users.find((u) => u.email === email)) return setError("Email already registered");

    const newUser = {
      ename: name,
      email,
      pass,
      role: "User",
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem("User", JSON.stringify(users));
    navigate("/login", { replace: true });
  };

  return (
    <div className="auth-page">
      {/* BACKGROUND REFRACTION BLOBS */}
      <div className="blob-container">
        <div className="blob blob-blue"></div>
        <div className="blob blob-pink"></div>
        <div className="blob blob-purple"></div>
      </div>

      {/* CENTERED GLASS FORM CARD */}
      <div className="auth-box glass-card">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="ename"
              placeholder="Full Name"
              value={user.ename}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={user.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="pass"
              placeholder="Password"
              value={user.pass}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPass"
              placeholder="Confirm Password"
              value={user.confirmPass}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" className="ios-btn">
            Create Account
          </button>
        </form>

        <p className="switch-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}