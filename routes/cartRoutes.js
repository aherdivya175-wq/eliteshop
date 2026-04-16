const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// ✅ Add to Cart
router.post("/add", async (req, res) => {
  try {
    const { productId, name, price, quantity, userId } = req.body;

    let item = await Cart.findOne({ productId, userId });

    if (item) {
      item.quantity += quantity;
      await item.save();
    } else {
      item = new Cart({ productId, name, price, quantity, userId });
      await item.save();
    }

    res.json({ message: "Item added", item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get Cart
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.find({ userId: req.params.userId });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update Quantity
router.put("/update/:id", async (req, res) => {
  try {
    const item = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity: req.body.quantity },
      { new: true }
    );
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete Item
router.delete("/delete/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Clear Cart
router.delete("/clear/:userId", async (req, res) => {
  try {
    await Cart.deleteMany({ userId: req.params.userId });
    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;