import { useState, useEffect } from "react";
import "./ManageUsers.css";

const generateId = () =>
  Date.now().toString() + Math.floor(Math.random() * 1000);

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  // 📥 Load safely
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("User")) || [];

      // ensure every user has ID (important fix)
      const safeUsers = stored.map((u) => ({
        ...u,
        id: u.id || generateId(),
      }));

      setUsers(safeUsers);
    } catch {
      setUsers([]);
    }
  }, []);

  // 💾 Sync safely
  useEffect(() => {
    if (users.length >= 0) {
      localStorage.setItem("User", JSON.stringify(users));
    }
  }, [users]);

  // ❌ FIXED delete (ID based)
  const handleDelete = (id) => {
    if (!window.confirm("Delete user?")) return;
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="users-container">
      <h1 className="users-title">Manage Users</h1>

      {users.length === 0 ? (
        <p className="empty">No users found</p>
      ) : (
        <div className="users-grid">
          {users.map((u) => {
            const initial =
              u?.email?.charAt(0).toUpperCase() || "U";

            return (
              <div className="user-card" key={u.id}>
                <div className="avatar">{initial}</div>

                <h3>{u.ename || "No Name"}</h3>
                <p className="email">{u.email || "No Email"}</p>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(u.id)} // ✅ FIXED
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}