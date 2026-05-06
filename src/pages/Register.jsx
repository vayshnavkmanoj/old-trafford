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

    if (name.length < 3) {
      return setError("Name must be at least 3 characters");
    }

    if (pass.length < 4) {
      return setError("Password must be at least 4 characters");
    }

    if (pass !== user.confirmPass) {
      return setError("Passwords do not match");
    }

    const users = JSON.parse(localStorage.getItem("User") || "[]");

    if (users.find((u) => u.email === email)) {
      return setError("Email already registered");
    }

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
      <div className="auth-hero">
        <h1>Join FireStore</h1>
        <p>Create your account and start shopping</p>
      </div>

      <div className="auth-box">
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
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

          <input
            type="password"
            name="confirmPass"
            placeholder="Confirm Password"
            value={user.confirmPass}
            onChange={handleChange}
            required
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Create Account</button>
        </form>

        <p className="switch">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}