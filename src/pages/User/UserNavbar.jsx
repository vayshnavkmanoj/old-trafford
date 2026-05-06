import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./UserNavbar.css";

export default function UserNavbar() {
  const navigate = useNavigate();
  const profileRef = useRef();

  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // LOAD USER
  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem("loggeduser")));
    } catch {
      setUser(null);
    }
  }, []);

  // LOAD CART COUNT (FIXED: updates on every render change dependency)
  useEffect(() => {
    if (!user?.email) return;

    const userKey = `Cart_${user.email}`;

    const loadCart = () => {
      try {
        const cart = JSON.parse(localStorage.getItem(userKey) || "[]");

        const total = cart.reduce(
          (sum, item) => sum + Number(item.cartQuantity || 1),
          0
        );

        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    };

    loadCart();

    // 🔥 LIVE UPDATE FIX (important)
    window.addEventListener("storage", loadCart);

    return () => window.removeEventListener("storage", loadCart);
  }, [user]);

  // CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("Role");
    localStorage.removeItem("loggeduser");

    navigate("/login", { replace: true });
  };

  if (!user) return null;

  const initial = user?.ename?.charAt(0).toUpperCase() || "U";

  return (
    <nav className="user-navbar">
      <div className="nav-container">

        {/* LEFT */}
        <div className="nav-left">
          <button
            className="mobile-btn"
            onClick={() => {
              setIsMobileMenuOpen((p) => !p);
              setIsProfileOpen(false);
            }}
          >
            ☰
          </button>

          <Link to="/user" className="brand">
            Fire<span>Store</span>
          </Link>
        </div>

        {/* CENTER */}
        <div className="nav-links">
          <Link to="/user" className="link">Shop</Link>

          <Link to="/cart" className="link cart-link">
            Cart
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>

          <Link to="/user/orders" className="link">Orders</Link>
        </div>

        {/* RIGHT */}
        <div className="profile" ref={profileRef}>
          <button
            className="avatar"
            onClick={() => {
              setIsProfileOpen((p) => !p);
              setIsMobileMenuOpen(false);
            }}
          >
            {initial}
          </button>

          {isProfileOpen && (
            <div className="dropdown">
              <p className="name">{user?.ename || "User"}</p>
              <p className="email">{user?.email}</p>

              <button onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <Link to="/user">Shop</Link>
          <Link to="/cart">
            Cart {cartCount > 0 && `(${cartCount})`}
          </Link>
          <Link to="/user/orders">Orders</Link>
        </div>
      )}
    </nav>
  );
}