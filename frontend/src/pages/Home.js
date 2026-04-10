import React from "react";
import ProductCard from "../components/ProductCard";

const Home = ({ products, addToCart }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Products</h2>
      <div style={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px", padding: "20px" },
};

export default Home;