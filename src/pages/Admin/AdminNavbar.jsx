import { useState, useEffect, useRef } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import "./AdminNavbar.css";

export default function AdminNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [role, setRole] = useState(localStorage.getItem("Role"));
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("loggeduser"));
    } catch {
      return null;
    }
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const profileRef = useRef();

  // 🔄 sync storage
  useEffect(() => {
    const sync = () => {
      setRole(localStorage.getItem("Role"));

      try {
        setUser(JSON.parse(localStorage.getItem("loggeduser")));
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  // 📱 close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }, [location]);

  // 🧠 close dropdown outside click
  useEffect(() => {
    const close = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // 🔐 safe role check (FIXED)
  const normalizedRole = (role || "").toLowerCase();

  if (normalizedRole !== "admin") {
    return <Navigate to="/login" replace />;
  }

  // 🚪 logout
  const handleLogout = () => {
    localStorage.removeItem("Role");
    localStorage.removeItem("loggeduser");
    navigate("/login", { replace: true });
  };

  const userInitial = user?.email?.charAt(0).toUpperCase() || "A";

  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  };

  return (
    <nav className="premium-navbar">
      <div className="nav-container">

        {/* LEFT */}
        <div className="nav-left">
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen((p) => !p)}
          >
            ☰
          </button>

          <Link to="/admin/dashboard" className="nav-brand">
            Admin<span>Panel</span>
          </Link>
        </div>

        {/* DESKTOP LINKS */}
        <div className="nav-links">
          <Link to="/admin/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/admin/users" className="nav-link">Users</Link>
          <Link to="/admin/products" className="nav-link">Products</Link>
          <Link to="/admin/orders" className="nav-link">Orders</Link>
        </div>

        {/* PROFILE */}
        <div className="nav-profile" ref={profileRef}>
          <button
            className="profile-btn"
            onClick={() => setIsProfileOpen((p) => !p)}
          >
            {userInitial}
          </button>

          {isProfileOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-user">
                {user?.email || "Admin"}
              </div>

              <button
                onClick={() => {
                  handleLogout();
                  closeMenus();
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>

      </div>

      {/* MOBILE */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <Link onClick={closeMenus} to="/admin/dashboard">Dashboard</Link>
          <Link onClick={closeMenus} to="/admin/users">Users</Link>
          <Link onClick={closeMenus} to="/admin/products">Products</Link>
          <Link onClick={closeMenus} to="/admin/orders">Orders</Link>
        </div>
      )}
    </nav>
  );
}