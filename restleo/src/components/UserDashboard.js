import React from "react";
import { useNavigate } from "react-router-dom";
import "./components.css";
import tomatoImage from "../images/Tomato.jpg"; // relative path
import potatoImage from "../images/Potato.jpg"; // relative path
import userimage from "../images/user.jpg";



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

          <select className="custom-category-dropdown">
            <option value="">Categories</option>
            <option value="vegetables">Vegetables</option>
            <option value="leafy">Leafy</option>
            <option value="fruits">Fruits</option>
          </select>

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
            <h3>Filter by Categories</h3>
            <ul>
              <li>Vegetables</li>
              <li>Leafy</li>
              <li>Fruits</li>
            </ul>
          </div>

          {/* Filter by Price */}
          <div className="custom-filter-section">
            <h3>Filter by Price</h3>
            <ul>
              <li>0 - 100</li>
              <li>100 - 200</li>
              <li>200 - 300</li>
              <li>300 - 400</li>
              <li>400 - 500</li>
            </ul>
          </div>
        </aside>

        {/* ===== Dashboard Content ===== */}
        <main className="custom-dashboard-content">
         
            <div class="card-grid">
              <div class="dashboard-card">
                <img src={tomatoImage} alt="Tomato" className="card-image" />

                <h3> Tomato</h3>
                <p>Price: 5rs</p>
              </div>


              <div class="dashboard-card">
                <img 
                  src={potatoImage}
                  alt="Potato" 
                  class="card-image"
                />
                <h3> Potato</h3>
                <p>Price: 3rs</p>
                
              </div>
              <div class="dashboard-card">
                <img src={tomatoImage} alt="Tomato" className="card-image" />

                <h3> Tomato</h3>
                <p>Price: 5rs</p>
              </div>
              <div class="dashboard-card">
                <img 
                  src={potatoImage}
                  alt="Potato" 
                  class="card-image"
                />
                <h3> Potato</h3>
                <p>Price: 3rs</p>
                
              </div>
              <div class="dashboard-card">
                <img src={tomatoImage} alt="Tomato" className="card-image" />

                <h3>Tomato</h3>
                <p>Price: 5rs</p>
              </div>
              <div class="dashboard-card">
                <img 
                  src={potatoImage}
                  alt="Potato" 
                  class="card-image"
                />
                <h3> Potato</h3>
                <p>Price: 3rs</p>
                
              </div>


              <div class="dashboard-card">
                <img src={tomatoImage} alt="Tomato" className="card-image" />

                <h3> Tomato</h3>
                <p>Price: 5rs</p>
              </div>
              <div class="dashboard-card">
                <img src={tomatoImage} alt="Tomato" className="card-image" />

                <h3>Tomato</h3>
                <p>Price: 5rs</p>
              </div>
              
            </div>

        </main>
      </div>
    </div>
  );
}

export default UserDashboard;
