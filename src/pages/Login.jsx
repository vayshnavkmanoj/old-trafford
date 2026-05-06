import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({ email: "", pass: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Admin Access Logic
    if (user.email === "admin@gmail.com" && user.pass === "admin") {
      localStorage.setItem("Role", "Admin");
      localStorage.setItem(
        "loggeduser",
        JSON.stringify({ email: user.email, role: "Admin" })
      );
      navigate("/admin/dashboard", { replace: true });
      return;
    }

    // User Access Logic
    const users = JSON.parse(localStorage.getItem("User") || "[]");
    const exist = users.find(
      (u) => u.email === user.email && u.pass === user.pass
    );

    if (!exist) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("Role", "User");
    localStorage.setItem(
      "loggeduser",
      JSON.stringify({ ...exist, role: "User" })
    );

    navigate("/user", { replace: true });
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
        <h2>Login</h2>
        <p className="subtitle">Welcome back! Please enter your details.</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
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
          </div>

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" className="ios-btn">
            Login
          </button>
        </form>

        <p className="switch-text">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
}