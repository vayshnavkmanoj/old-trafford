import { useState, useEffect } from "react";
import "./Admin.css";

export default function Admin() {

  // 🔐 Logged user
  const [loggeduser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("loggeduser"));
    } catch {
      return null;
    }
  });

  // 👥 Users list (FIXED KEY)
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("User")) || []; // ✅ FIXED
    } catch {
      return [];
    }
  });

  // 🔄 Sync
  useEffect(() => {
    localStorage.setItem("User", JSON.stringify(users)); // ✅ FIXED
  }, [users]);

  // ❌ Delete
  const handleDelete = (index) => {
    if (!window.confirm("Delete this user?")) return;
    setUsers(users.filter((_, i) => i !== index));
  };

  // 🔐 Role check FIXED
  if (!loggeduser || loggeduser.role !== "Admin") {
    return <h2 className="access-denied">Access Denied</h2>;
  }

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* Logged User */}
      <div className="card">
        <h2>Logged In User</h2>

        {loggeduser ? (
          <div className="user-info">
            <p><strong>Name:</strong> {loggeduser.ename || "Admin"}</p>
            <p><strong>Email:</strong> {loggeduser.email}</p>
          </div>
        ) : (
          <p>No user logged in</p>
        )}
      </div>

      {/* Users Table */}
      <div className="card">
        <h2>All Users</h2>

        {users.length > 0 ? (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((u, index) => (
                  <tr key={u.email || index}> {/* ✅ FIXED */}
                    <td>{index + 1}</td>
                    <td>{u?.ename || "N/A"}</td>
                    <td>{u?.email || "N/A"}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty">No users found</p>
        )}
      </div>
    </div>
  );
}