import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(res.data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <img src={product.image} alt={product.name} style={{ width: "300px", height: "300px", objectFit: "cover" }} />
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>
      <p>{product.description}</p>
      <button onClick={() => addToCart(product)} style={styles.cartBtn}>Add to Cart</button>
    </div>
  );
};

const styles = { cartBtn: { marginTop: "10px", padding: "10px 20px", background: "#28a745", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" } };
export default ProductDetail;