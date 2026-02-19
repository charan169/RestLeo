import React from "react";
import { useNavigate } from "react-router-dom";
import "./components.css";
import Product from "./Product";
import Category from "./Category";
import Users from "./Users";
import {useState} from "react";
function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [showproduct,setshowproduct]=useState(false);
  const [showcategory,setshowcategory]=useState(false);
  const [shouwuser,setusershow]=useState(false);

  const handleLogout = () => {
    onLogout(); // Clears userType
    navigate("/"); // Redirect to landing page
  };

  const onProductShow=()=>{
    setshowproduct(true);
    setshowcategory(false);
    setusershow(false);
  }

  const onCategoryShow=()=>{
    setshowcategory(true);
    setshowproduct(false);
    setusershow(false);
  }

  const onUserShow=()=>{
    setusershow(true);
    setshowproduct(false);
    setshowcategory(false);
  }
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
              <li onClick={onProductShow}>Products</li>
              <li onClick={onCategoryShow}>Categories</li>
              <li onClick={onUserShow}>Users</li>
              <li>Payment History</li>
            </ul>
          </div>
        </aside>

        {/* ===== Dashboard Content ===== */}
        <main className="custom-dashboard-content">
         {showproduct && <Product/>}
         {showcategory && <Category/>}
         {shouwuser && <Users/>}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
