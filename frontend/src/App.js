import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

// Pages
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CartPage from "./pages/CartPage";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageProducts from "./pages/admin/ManageProducts";
import ManageOrders from "./pages/admin/ManageOrders";
import ManageUsers from "./pages/admin/ManageUsers";

// User Pages
import UserDashboard from "./pages/user/UserDashboard";
import Orders from "./pages/user/Orders";
import Profile from "./pages/user/Profile";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  // Fetch products
  const getProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Login
  const loginHandler = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", { email, password });
      const userData = res.data;
      setUser(userData);
      alert("Login Successful ✅");
      return userData;
    } catch (err) {
      console.error(err);
      alert("Login Failed ❌");
      throw err;
    }
  };

  // Logout
  const logoutHandler = () => {
    setUser(null);
    alert("Logged out ✅");
  };

  // Cart handlers
  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((item) => item._id === product._id);
      if (exists) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item._id !== productId));
  };

  // Protected Routes
  const AdminRoute = ({ children }) => (user && user.role === "admin" ? children : <Navigate to="/login" />);
  const UserRoute = ({ children }) => (user && user.role === "user" ? children : <Navigate to="/login" />);

  return (
    <Router>
      <div style={{ fontFamily: "Segoe UI, sans-serif", background: "#f4f6f8", minHeight: "100vh" }}>
        <Navbar user={user} logoutHandler={logoutHandler} cartItems={cartItems} />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
          <Route path="/login" element={<Login loginHandler={loginHandler} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<CartPage cartItems={cartItems} removeFromCart={removeFromCart} />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/products" element={<AdminRoute><ManageProducts /></AdminRoute>} />
          <Route path="/admin/orders" element={<AdminRoute><ManageOrders /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />

          {/* User Routes */}
          <Route path="/user" element={<UserRoute><UserDashboard /></UserRoute>} />
          <Route path="/user/orders" element={<UserRoute><Orders /></UserRoute>} />
          <Route path="/user/profile" element={<UserRoute><Profile /></UserRoute>} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;