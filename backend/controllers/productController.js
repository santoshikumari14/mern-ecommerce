const Product = require("../models/Product");

// 🔹 Add Product
const addProduct = async (req, res) => {
  try {
    const { name, price, description, image, countInStock } = req.body;

    const product = await Product.create({
      name,
      price,
      description,
      image,
      countInStock,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Get All Products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addProduct, getProducts };