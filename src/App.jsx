import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Pages
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Protect from "./pages/Protect";

// Navbars
import CommonNavbar from "./pages/CommonNavbar";
import UserNavbar from "./pages/User/UserNavbar";
import AdminNavbar from "./pages/Admin/AdminNavbar";

// User
import Userindex from "./pages/User/Userindex";
import Cart from "./pages/User/Cart";
import UserOrders from "./pages/User/UserOrders";

// Admin
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import AdminProduct from "./pages/Admin/AdminProduct";
import AdminOrders from "./pages/Admin/AdminOrders";

function AppContent() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load role
  useEffect(() => {
    setRole(localStorage.getItem("Role"));
  }, []);

  // Sync role across tabs
  useEffect(() => {
    const syncRole = () => {
      setRole(localStorage.getItem("Role"));
    };

    window.addEventListener("storage", syncRole);
    return () => window.removeEventListener("storage", syncRole);
  }, []);

  // Initialize products once
  useEffect(() => {
    const initStore = async () => {
      try {
        const stored = JSON.parse(localStorage.getItem("Products")) || [];

        if (stored.length === 0) {
          const res = await fetch("https://fakestoreapi.com/products?limit=8");
          const data = await res.json();

          const products = data.map((item) => ({
            id: Date.now() + Math.random(),
            productname: item.title,
            productprice: Math.round(item.price * 80),
            quantity: Math.floor(Math.random() * 20) + 5,
            image: item.image,
          }));

          localStorage.setItem("Products", JSON.stringify(products));
        }
      } catch (err) {
        console.error("Init failed:", err);
      }

      setLoading(false);
    };

    initStore();
  }, []);

  // Loader
  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader"></div>
        <p>Loading Store...</p>
      </div>
    );
  }

  return (
    <>
      {/* Navbar */}
      {role === "Admin" ? (
        <AdminNavbar />
      ) : role === "User" ? (
        <UserNavbar />
      ) : (
        <CommonNavbar />
      )}

      <div className="main-content">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* User */}
          <Route
            path="/user"
            element={
              <Protect role="User">
                <Userindex />
              </Protect>
            }
          />
          <Route
            path="/cart"
            element={
              <Protect role="User">
                <Cart />
              </Protect>
            }
          />
          <Route
            path="/user/orders"
            element={
              <Protect role="User">
                <UserOrders />
              </Protect>
            }
          />

          {/* Admin */}
          <Route
            path="/admin/dashboard"
            element={
              <Protect role="Admin">
                <AdminDashboard />
              </Protect>
            }
          />
          <Route
            path="/admin/users"
            element={
              <Protect role="Admin">
                <ManageUsers />
              </Protect>
            }
          />
          <Route
            path="/admin/products"
            element={
              <Protect role="Admin">
                <AdminProduct />
              </Protect>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <Protect role="Admin">
                <AdminOrders />
              </Protect>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}