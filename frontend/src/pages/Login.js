import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ loginHandler }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = await loginHandler(email, password);
      if (userData.role === "admin") navigate("/admin");
      else navigate("/user");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={styles.loginCard}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required />
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
};

const styles = {
  loginCard: { background: "#fff", padding: "20px", margin: "50px auto", width: "300px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", textAlign: "center" },
  input: { width: "90%", padding: "10px", margin: "10px 0", borderRadius: "5px", border: "1px solid #ccc" },
  button: { padding: "10px 20px", background: "#4facfe", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
};

export default Login;