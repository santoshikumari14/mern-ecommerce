import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ width: "200px", backgroundColor: "#333", color: "#fff", minHeight: "100vh", padding: "20px" }}>
      <h2>Admin Panel</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/admin/products" style={{ color: "#fff" }}>Manage Products</Link></li>
        <li><Link to="/admin/orders" style={{ color: "#fff" }}>Manage Orders</Link></li>
        <li><Link to="/admin/users" style={{ color: "#fff" }}>Manage Users</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;