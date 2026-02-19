import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./components.css";
import userimage from "../images/user.jpg";
import UserviewCategory from "./UserViewCategory";
import UserViewProduct from "./UserViewProduct";

function UserDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState(""); 
  const [cart, setCart] = useState([]); // 🔹 store cart items

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  // 🔹 Add product to cart
  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    console.log("Cart:", [...cart, product]); // Debugging
    alert(product.price);
  };

  return (
    <div className="custom-dashboard-layout">
      <nav className="custom-top-navbar">
        <div className="custom-brand">RestLeo</div>

        <div className="custom-right-section">
          <input
            type="text"
            placeholder="Search products..."
            className="custom-search-box"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* 🔹 Show cart count */}
          <button className="custom-cart-btn">🛒 Cart ({cart.length})</button>

          <img src={userimage} alt="User" className="custom-profile-logo" />

          <button className="custom-cart-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="custom-main-section">
        <aside className="custom-side-navbar">
          <div className="custom-filter-section">
            <h3>My Orders</h3>
          </div>
        </aside>

        <main className="custom-dashboard-content">
          <UserviewCategory searchQuery={searchQuery} onAddToCart={handleAddToCart}/>
          <hr className="custom-line" />
          {/* 🔹 Pass function down to products */}
         {/* <UserViewProduct searchQuery={searchQuery} onAddToCart={handleAddToCart} /> */}
        </main>
      </div>
    </div>
  );
}

export default UserDashboard;
