import React from "react";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>User Dashboard</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/user/orders">My Orders</Link></li>
        <li><Link to="/user/profile">Profile</Link></li>
        <li><Link to="/cart">Cart</Link></li>
      </ul>
    </div>
  );
};

export default UserDashboard;