import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [addedItem, setAddedItem] = useState("");

  useEffect(() => {
    try {
      setProducts(JSON.parse(localStorage.getItem("Products")) || []);
    } catch {
      setProducts([]);
    }
  }, []);

  const handleAddToCart = (productName) => {
    setAddedItem(productName);
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 2500);
  };

  const featuredProducts = products.slice(0, 6);

  return (
    <div className="home">
      {showPopup && (
        <div className="ios-popup">
          <div className="ios-popup-content">
            <span className="check-icon">✓</span>
            <p>Added to Cart</p>
            <small>{addedItem}</small>
          </div>
        </div>
      )}

      <div className="blob-container">
        <div className="blob blob-blue"></div>
        <div className="blob blob-pink"></div>
        <div className="blob blob-purple"></div>
      </div>

      <section className="hero">
        <div className="hero-content">
          <h1>Discover <span>Premium</span> Products</h1>
          <p>Shop the latest trends with style, quality, and unbeatable prices.</p>
          <Link to="/user" className="hero-btn">Start Shopping</Link>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Products</h2>
        {featuredProducts.length === 0 ? (
          <p className="empty">No products available</p>
        ) : (
          <div className="container featured-container">
            <div className="product-grid">
              {featuredProducts.map((p, i) => (
                <div className="product-card" key={p.id || i}>
                  <img
                    src={p.image || "https://via.placeholder.com/250"}
                    alt={p.productname || "product"}
                    className="product-image"
                  />
                  <h3>{p.productname || "Unnamed"}</h3>
                  <p className="price">₹{p.productprice || 0}</p>
                  <p className="stock">Stock: {p.quantity || "N/A"}</p>
                  
                  <div className="card-actions">
                    <button className="btn btn-primary">Buy Now</button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleAddToCart(p.productname)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="view-all">
          <Link to="/user">View All Products →</Link>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to explore more?</h2>
        <Link to="/register" className="cta-btn">Create Account</Link>
      </section>
    </div>
  );
}