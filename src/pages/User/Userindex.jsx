import { useState, useEffect } from "react";
import "./Userindex.css";

export default function Userindex() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    try {
      setProducts(JSON.parse(localStorage.getItem("Products")) || []);
    } catch {
      setProducts([]);
    }
  }, []);

  const handleAddToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("loggeduser") || "null");

    if (!user) {
      alert("Please login first!");
      return;
    }

    const userKey = `Cart_${user.email}`;
    let cart = JSON.parse(localStorage.getItem(userKey) || "[]");

    const existingIndex = cart.findIndex(
      (item) => item.productname === product.productname
    );

    const stock = Number(product.quantity || 0);

    // OUT OF STOCK CHECK
    if (stock <= 0) {
      return alert("Out of stock!");
    }

    if (existingIndex >= 0) {
      const currentQty = cart[existingIndex].cartQuantity || 1;

      if (currentQty >= stock) {
        return alert("Stock limit reached!");
      }

      cart[existingIndex].cartQuantity = currentQty + 1;
    } else {
      cart.push({
        ...product,
        cartQuantity: 1,
        id: Date.now(),
      });
    }

    localStorage.setItem(userKey, JSON.stringify(cart));
    alert(`${product.productname} added to cart`);
  };

  return (
    <div className="shop-container">
      <h1 className="shop-title">Explore Products</h1>

      {products.length === 0 ? (
        <p className="empty">No products available</p>
      ) : (
        <div className="shop-grid">
          {products.map((p, i) => {
            const stock = Number(p.quantity || 0);

            return (
              <div className="shop-card" key={p.id || i}>
                
                {/* IMAGE */}
                <div className="image-box">
                  <img
                    src={p.image || "https://via.placeholder.com/250"}
                    alt={p.productname}
                  />

                  {stock > 0 && <span className="badge">Available</span>}
                </div>

                {/* INFO */}
                <div className="shop-info">
                  <h3 title={p.productname}>
                    {p.productname || "Unnamed"}
                  </h3>

                  <p className="price">₹{Number(p.productprice || 0)}</p>

                  <p className="stock">
                    {stock > 0 ? `Stock: ${stock}` : "Out of Stock"}
                  </p>
                </div>

                {/* BUTTON */}
                <button
                  className="add-btn"
                  onClick={() => handleAddToCart(p)}
                  disabled={stock <= 0}
                >
                  {stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}