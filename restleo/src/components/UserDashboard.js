import React from "react";
import { useNavigate } from "react-router-dom";
import "./components.css";
import userimage from "../images/user.jpg";
import UserviewCategory from "./UserViewCategory";
import UserViewProduct from "./UserViewProduct";

function UserDashboard({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();        // Clear user type
    navigate("/");     // Redirect to landing page
  };

  return (
    <div className="custom-dashboard-layout">
      {/* ===== Custom Top Navbar ===== */}
      <nav className="custom-top-navbar">
        {/* LEFT: Brand */}
        <div className="custom-brand">RestLeo</div>

        {/* RIGHT: Search + Categories + Cart + Profile + Logout */}
        <div className="custom-right-section">
          <input
            type="text"
            placeholder="Search products..."
            className="custom-search-box"
          />

          

          <button className="custom-cart-btn">🛒 Cart</button>

          <img
            src={userimage}
            alt="User"
            className="custom-profile-logo"
          />

          <button
            className="custom-cart-btn" // Same color as cart
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* ===== MAIN SECTION ===== */}
      <div className="custom-main-section">
        {/* ===== Side Navbar ===== */}
        <aside className="custom-side-navbar">
          {/* Filter by Categories */}
          <div className="custom-filter-section">
            <h3>My Orders</h3>
          </div>
        </aside>

        {/* ===== Dashboard Content ===== */}
        <main className="custom-dashboard-content">
         
            <UserviewCategory/>
            <hr class="custom-line"></hr>
            <UserViewProduct/>
        </main>
      </div>
    </div>
  );
}

export default UserDashboard;
