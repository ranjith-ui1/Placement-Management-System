import React from "react";
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <h2>Placement Management System</h2>
      <div>
        <Link to="/">Home</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/registration">Registration</Link>
      </div>
    </nav>
  );
}

export default Navbar;