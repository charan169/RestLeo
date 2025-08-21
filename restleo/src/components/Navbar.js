import React from "react";
import "./components.css";

function Navbar({ onLogin, onRegister, loggedIn }) {
  return (
    <nav className="navbar">
      <div className="navbar-left">Restleo</div>
      <div className="navbar-right">
        {!loggedIn && (
          <>
            <button onClick={onLogin} className="nav-button">Login</button>
            <button onClick={onRegister} className="nav-button">Register</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
