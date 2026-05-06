import { useState, useEffect } from "react";
import "./AdminProduct.css";

const generateId = () =>
  Date.now().toString() + Math.floor(Math.random() * 1000);

export default function AdminProduct() {
  const [product, setProduct] = useState({
    productname: "",
    productprice: "",
    quantity: "",
    image: "",
  });

  const [products, setProducts] = useState([]);

  // 📥 Load once
  useEffect(() => {
    try {
      setProducts(JSON.parse(localStorage.getItem("Products")) || []);
    } catch {
      setProducts([]);
    }
  }, []);

  // 💾 Sync only after load
  useEffect(() => {
    if (products.length >= 0) {
      localStorage.setItem("Products", JSON.stringify(products));
    }
  }, [products]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();

    const price = Number(product.productprice);
    const qty = Number(product.quantity);

    // 🔴 FIXED VALIDATION
    if (!product.productname.trim()) return alert("Product name required");
    if (isNaN(price) || price <= 0) return alert("Invalid price");
    if (isNaN(qty) || qty < 0) return alert("Invalid quantity");

    const newProduct = {
      id: generateId(), // ✅ FIXED
      productname: product.productname.trim(),
      productprice: price,
      quantity: qty,
      image: product.image.trim(),
    };

    setProducts((prev) => [...prev, newProduct]);

    setProduct({
      productname: "",
      productprice: "",
      quantity: "",
      image: "",
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete product?")) return;
    setProducts(products.filter((p) => p.id !== id)); // ✅ FIXED
  };

  return (
    <div className="product-admin-container">
      <h1 className="product-title">Manage Products</h1>

      {/* FORM */}
      <div className="add-product-card">
        <h3>Add New Product</h3>

        <form onSubmit={handleAdd} className="product-form">
          <input
            type="text"
            name="productname"
            placeholder="Product Name"
            value={product.productname}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="productprice"
            placeholder="Price ₹"
            value={product.productprice}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={product.quantity}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={product.image}
            onChange={handleChange}
          />

          <button type="submit">Add Product</button>
        </form>
      </div>

      {/* PRODUCTS */}
      {products.length === 0 ? (
        <p className="empty">No products available</p>
      ) : (
        <div className="products-grid">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              <img
                src={p.image || "https://via.placeholder.com/200"}
                alt={p.productname}
                onError={(e) =>
                  (e.target.src = "https://via.placeholder.com/200")
                }
              />

              <h3>{p.productname}</h3>
              <p className="price">₹{p.productprice}</p>
              <p className="qty">Stock: {p.quantity}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(p.id)} // ✅ FIXED
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}