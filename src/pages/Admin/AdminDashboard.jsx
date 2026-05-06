import { useState, useEffect } from "react";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [loggeduser, setLoggedUser] = useState(null);
  const [stats, setStats] = useState({ users: 0, orders: 0 });

  // 🔐 Load admin
  useEffect(() => {
    try {
      const data = localStorage.getItem("loggeduser");
      if (data) setLoggedUser(JSON.parse(data));
    } catch {
      setLoggedUser(null);
    }
  }, []);

  // 📊 Load stats safely
  useEffect(() => {
    const loadStats = () => {
      try {
        const users = JSON.parse(localStorage.getItem("User") || "[]"); // ✅ FIXED
        const orders = JSON.parse(localStorage.getItem("Orders") || "[]");

        setStats({
          users: Array.isArray(users) ? users.length : 0,
          orders: Array.isArray(orders) ? orders.length : 0
        });
      } catch {
        setStats({ users: 0, orders: 0 });
      }
    };

    loadStats();

    // 🔄 sync if localStorage changes (multi-tab support)
    window.addEventListener("storage", loadStats);

    return () => window.removeEventListener("storage", loadStats);
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <div className="dashboard-grid">

        {/* Profile */}
        <div className="dashboard-card">
          <h3>👤 Admin Info</h3>
          <p><strong>Role:</strong> Admin</p>
          <p><strong>Email:</strong> {loggeduser?.email || "Admin"}</p>
        </div>

        {/* Stats */}
        <div className="dashboard-card highlight">
          <h3>📊 Quick Stats</h3>
          <p>Users: <strong>{stats.users}</strong></p>
          <p>Orders: <strong>{stats.orders}</strong></p>
        </div>

      </div>
    </div>
  );
}