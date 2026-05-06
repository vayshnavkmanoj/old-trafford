import { useState } from "react";
import "./AdminOrders.css";

export default function AdminOrders() {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("Orders")) || [];
    } catch {
      return [];
    }
  });

  // 🚀 safer update using ID instead of index
  const handleSend = (id) => {
    const updated = orders.filter((order) => order.id !== id);

    setOrders(updated);
    localStorage.setItem("Orders", JSON.stringify(updated));
  };

  // 💰 FIXED calculation
  const calculateTotal = (items = []) => {
    return items.reduce(
      (sum, item) =>
        sum +
        (Number(item.productprice) || 0) *
        (Number(item.cartQuantity) || 1), // ✅ FIXED
      0
    );
  };

  return (
    <div className="orders-container">
      <h1 className="orders-title">Customer Orders</h1>

      {orders.length === 0 ? (
        <p className="empty">No pending orders</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order, index) => {
            const total = calculateTotal(order.items);

            return (
              <div className="order-card" key={order.id || index}>

                {/* HEADER */}
                <div className="order-header">
                  <h3>Order #{String(order.id).slice(-5)}</h3>
                  <span className="order-email">
                    {order.userEmail || "N/A"}
                  </span>
                </div>

                {/* ITEMS */}
                <div className="order-items">
                  {order.items?.length > 0 ? (
                    order.items.map((item, idx) => (
                      <div key={idx} className="order-item">
                        {item.productname || "Item"} ×{" "}
                        {Number(item.cartQuantity) || 1}
                      </div>
                    ))
                  ) : (
                    <span>No items</span>
                  )}
                </div>

                {/* FOOTER */}
                <div className="order-footer">
                  <span className="order-total">₹{total}</span>

                  <button
                    className="send-btn"
                    onClick={() => handleSend(order.id)} // ✅ FIXED
                  >
                    Mark as Sent
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}