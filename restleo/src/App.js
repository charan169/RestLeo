import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import "./components/components.css";

function App() {
  const [userType, setUserType] = useState(localStorage.getItem("userType") || "");
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLoginSuccess = (type) => {
    localStorage.setItem("userType", type);
    setUserType(type);
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("userType");
    setUserType("");
  };

  return (
    <BrowserRouter>
      <div className="app">
        {/* Show Navbar only when not logged in */}
        {userType === "" && !showLogin && !showRegister && (
          <Navbar
            onLogin={() => setShowLogin(true)}
            onRegister={() => setShowRegister(true)}
            loggedIn={false}
          />
        )}

        {/* Login & Register Modals */}
        {showLogin && <Login onLoginSuccess={handleLoginSuccess} />}
        {showRegister && <Register onClose={() => setShowRegister(false)} />}

        <div className="body-content">
          <Routes>
            {/* Landing Page / Redirects */}
            <Route
              path="/"
              element={
                userType === "" ? (
                  <div className="landing-image-container">
                    <img
                      src={require("./images/vegetables.jpg")}
                      alt="Landing"
                      className="landing-image"
                    />
                  </div>
                ) : userType === "user" ? (
                  <Navigate to="/user" replace />
                ) : (
                  <Navigate to="/admin" replace />
                )
              }
            />

            {/* User Dashboard */}
            <Route
              path="/user"
              element={
                userType === "user" ? (
                  <UserDashboard onLogout={handleLogout} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            {/* Admin Dashboard */}
            <Route
              path="/admin"
              element={
                userType === "admin" ? (
                  <AdminDashboard onLogout={handleLogout} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

            {/* Catch-all: redirect unknown paths */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
