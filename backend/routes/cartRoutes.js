const express = require("express");
const router = express.Router();

const { addToCart, getCart } = require("../controllers/cartController");

// Add to cart
router.post("/", addToCart);

// Get cart by user
router.get("/:userId", getCart);

module.exports = router;