import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import "./UserOrders.css";

export default function UserOrders() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem("loggeduser")));
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    try {
      setOrders(JSON.parse(localStorage.getItem("Orders")) || []);
    } catch {
      setOrders([]);
    }
  }, []);

  if (!user) return <Navigate to="/login" replace />;

  const userOrders = orders.filter((o) => o.userEmail === user.email);

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "status pending";
      case "Shipped":
        return "status shipped";
      case "Delivered":
        return "status delivered";
      default:
        return "status";
    }
  };

  return (
    <div className="orders-page">
      <h1 className="orders-title">My Orders</h1>

      {userOrders.length === 0 ? (
        <p className="empty">No orders yet</p>
      ) : (
        <div className="orders-list">
          {userOrders.map((o, index) => {
            const total = (o.items || []).reduce(
              (sum, item) =>
                sum +
                Number(item.productprice || 0) *
                Number(item.cartQuantity || 1),
              0
            );

            return (
              <div className="order-card" key={o.id || index}>
                <div className="order-header">
                  <h3>Order #{String(o.id).slice(0, 6)}</h3>
                  <span className={getStatusClass(o.status)}>
                    {o.status || "Pending"}
                  </span>
                </div>

                <div className="order-items">
                  {(o.items || []).map((item, i) => (
                    <div key={i} className="order-item">
                      {item.productname} × {item.cartQuantity || 1}
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <span className="total">₹{total}</span>

                  <span className="date">
                    {o.createdAt
                      ? new Date(o.createdAt).toLocaleString()
                      : "N/A"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}