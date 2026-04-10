const Order = require("../models/Order");

// 🔹 Create Order
const createOrder = async (req, res) => {
  try {
    const { userId, orderItems, totalPrice } = req.body;

    const order = await Order.create({
      userId,
      orderItems,
      totalPrice,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Get Orders by User
const getOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ userId }).populate("orderItems.productId");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getOrders };