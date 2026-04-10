import React from "react";

const CartPage = ({ cartItems, removeFromCart }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>Your Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px",
              }}
            >
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Qty: {item.quantity}</p>

              <button onClick={() => removeFromCart(item._id)}>
                Remove
              </button>
            </div>
          ))}

          <h2>Total: ₹{total}</h2>
          <button>Checkout</button>
        </>
      )}
    </div>
  );
};

export default CartPage;