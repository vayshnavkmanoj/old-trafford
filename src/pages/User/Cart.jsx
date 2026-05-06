import { useState, useEffect } from "react";
import "./Cart.css";

const generateId = () =>
  Date.now().toString() + Math.floor(Math.random() * 1000);

export default function Cart() {
  const user = JSON.parse(localStorage.getItem("loggeduser") || "null");
  const userKey = user ? `Cart_${user.email}` : null;

  const [cart, setCart] = useState([]);

  // 📥 Load cart safely
  useEffect(() => {
    if (!userKey) return;

    try {
      const stored = JSON.parse(localStorage.getItem(userKey)) || [];

      // ensure each item has stable id
      const safeCart = stored.map((item) => ({
        ...item,
        id: item.id || generateId(),
        cartQuantity: Number(item.cartQuantity || 1),
        productprice: Number(item.productprice || 0),
      }));

      setCart(safeCart);
    } catch {
      setCart([]);
    }
  }, [userKey]);

  // 💾 Sync cart
  useEffect(() => {
    if (!userKey) return;
    localStorage.setItem(userKey, JSON.stringify(cart));
  }, [cart, userKey]);

  // 🔐 login check
  if (!user) {
    return (
      <div className="cart-container">
        <h1>Your Cart</h1>
        <p>Please login to continue</p>
      </div>
    );
  }

  // ❌ FIXED delete (id-based)
  const handleDelete = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // 🛒 SINGLE BUY (safe copy)
  const handleBuySingle = (item) => {
    const orders = JSON.parse(localStorage.getItem("Orders") || "[]");

    const safeItem = {
      ...item,
      cartQuantity: Number(item.cartQuantity || 1),
    };

    orders.push({
      id: generateId(),
      userEmail: user.email,
      items: [safeItem],
      status: "Pending",
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("Orders", JSON.stringify(orders));

    setCart(cart.filter((c) => c.id !== item.id));
  };

  // 🛒 BUY ALL
  const handleBuyAll = () => {
    if (cart.length === 0) return;

    const orders = JSON.parse(localStorage.getItem("Orders") || "[]");

    const safeItems = cart.map((item) => ({
      ...item,
      cartQuantity: Number(item.cartQuantity || 1),
    }));

    orders.push({
      id: generateId(),
      userEmail: user.email,
      items: safeItems,
      status: "Pending",
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem("Orders", JSON.stringify(orders));

    setCart([]);
    localStorage.removeItem(userKey);
  };

  // 💰 TOTAL (safe math)
  const cartTotal = cart.reduce(
    (t, item) =>
      t +
      Number(item.productprice || 0) *
        Number(item.cartQuantity || 1),
    0
  );

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-grid">
            {cart.map((item) => (
              <div className="cart-card" key={item.id}>
                <img
                  src={item.image || "https://via.placeholder.com/200"}
                  alt={item.productname}
                />

                <div className="cart-info">
                  <h3>{item.productname}</h3>

                  <p className="price">₹{item.productprice}</p>

                  <p className="qty">
                    Qty: {item.cartQuantity}
                  </p>

                  <p className="subtotal">
                    ₹{item.productprice * item.cartQuantity}
                  </p>
                </div>

                <div className="cart-actions">
                  <button
                    className="remove"
                    onClick={() => handleDelete(item.id)}
                  >
                    Remove
                  </button>

                  <button
                    className="buy"
                    onClick={() => handleBuySingle(item)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-box">
            <h2>Total: ₹{cartTotal}</h2>

            <button className="checkout-btn" onClick={handleBuyAll}>
              Checkout All
            </button>
          </div>
        </>
      )}
    </div>
  );
}