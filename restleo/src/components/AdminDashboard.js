import React from "react";
import { useNavigate } from "react-router-dom";
import "./components.css";

function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout(); // Clears userType
    navigate("/"); // Redirect to landing page
  };

  return (
    <div className="custom-dashboard-layout">
      {/* ===== Custom Top Navbar ===== */}
      <nav className="custom-top-navbar">
        {/* LEFT: Brand */}
        <div className="custom-brand">RestLeo</div>

        {/* RIGHT: Logout */}
        <div className="custom-right-section">
          <button className="custom-cart-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {/* ===== MAIN SECTION ===== */}
      <div className="custom-main-section">
        {/* ===== Side Navbar ===== */}
        <aside className="custom-side-navbar">
          <div className="custom-filter-section">
            <h3>Admin Options</h3>
            <ul>
              <li>Add Products</li>
              <li>Add Categories</li>
              <li>View Users</li>
              <li>Payment History</li>
            </ul>
          </div>
        </aside>

        {/* ===== Dashboard Content ===== */}
        <main className="custom-dashboard-content">
          <h2>Admin Dashboard</h2>
          <p>Orders Completed: 15 (static)</p>
          <p>Revenue Generated: $5000 (static)</p>
          <p>Other stats can go here...</p>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
