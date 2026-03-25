import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Job Board</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/post">Post Job</Link>
      </div>
    </nav>
  );
}

export default Navbar;