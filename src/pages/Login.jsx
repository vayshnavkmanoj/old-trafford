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

    if (user.email === "admin@gmail.com" && user.pass === "admin") {
      localStorage.setItem("Role", "Admin");
      localStorage.setItem(
        "loggeduser",
        JSON.stringify({ email: user.email, role: "Admin" })
      );
      navigate("/admin/dashboard", { replace: true });
      return;
    }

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
      <div className="auth-hero">
        <h1>Welcome Back</h1>
        <p>Login to continue shopping premium products</p>
      </div>

      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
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

          {error && <p className="error">{error}</p>}

          <button type="submit">Login</button>
        </form>

        <p className="switch">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
}