import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CommonNavbar.css";

export default function CommonNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem("loggeduser")));
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const role = localStorage.getItem("Role");

    if (user && role === "User") {
      navigate("/user", { replace: true });
    } else if (user && role === "Admin") {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [user, navigate]);

  return (
    <nav className="common-navbar">
      <div className="nav-container">
        <div className="nav-left">
          <button
            className="mobile-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>

          <Link to="/" className="brand">
            OLD<span>TRAFFORD</span>
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/" className="link">Home</Link>
          <Link to="/login" className="btn-login">Login</Link>
          <Link to="/register" className="btn-register">Register</Link>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
          <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>Register</Link>
        </div>
      )}
    </nav>
  );
}