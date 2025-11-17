import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="brand">Fitness Pro</div>

      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        {!user && <NavLink to="/login">Login</NavLink>}
      </div>

      <div>
        {user ? (
          <button className="btn" onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login"><button className="btn">Sign in</button></Link>
        )}
      </div>
    </nav>
  );
}