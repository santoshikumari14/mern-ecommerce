import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ user, logoutHandler, cartItems }) => {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#111827",
        color: "white",
        alignItems: "center",
      }}
    >
      <h2>Gen-Z Fashion</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
          Cart ({cartItems.length})
        </Link>

        {!user ? (
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
            Login
          </Link>
        ) : (
          <button onClick={logoutHandler}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;