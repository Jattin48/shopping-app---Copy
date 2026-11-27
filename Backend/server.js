// server.js
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const connectDB = require('./config/db.js');
const User = require("./models/User");
const Product = require("./models/Product");
const Cart = require("./models/Cart");

const app = express();
const port = 8080;

// ---------- Middleware ----------
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve frontend files
app.use(cors())
// ---------- DB Connection ----------
// mongoose
//   .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/shopping_app")
//   .then(() => console.log("✅ MongoDB connected"))
//   .catch((err) => console.error("❌ MongoDB connection error:", err));
connectDB();

// ---------- Auth Routes ----------
  app.use('/api', globalLimiter);
  app.use('/api/auth', authLimiter, require('./routes/authRoutes'));
  app.use('/api/admin', require('./routes/adminRoutes'));
// ---------- Product Routes ----------
app.get("/api/products", async (_req, res) => {
  try {
    const products = await Product.find();
    return res.json(products);
  } catch (err) {
    console.error("Fetch products error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// ---------- Cart Routes ----------
app.post("/api/cart", async (req, res) => {
  try {
    const { productId, userId, quantity } = req.body;

    if (!productId || !userId || !quantity) {
      return res.status(400).json({ message: "productId, userId, quantity are required" });
    }

    // If the product already exists in the user's cart, increment quantity
    const existing = await Cart.findOne({ userId, productId });
    if (existing) {
      existing.quantity += Number(quantity);
      await existing.save();
      return res.status(200).json({ message: "Quantity updated", cartItem: existing });
    }

    const cartItem = new Cart({ productId, userId, quantity });
    await cartItem.save();
    return res.status(201).json({ message: "Added to cart", cartItem });
  } catch (err) {
    console.error("Add to cart error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.get("/api/cart/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const cart = await Cart.find({ userId }).populate("productId");
    return res.json(cart);
  } catch (err) {
    console.error("Fetch cart error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.delete("/api/cart/:userId/:productId", async (req, res) => {
  try {
    const { userId, productId } = req.params;
    await Cart.findOneAndDelete({ userId, productId });
    return res.json({ message: "Item removed from cart" });
  } catch (err) {
    console.error("Remove cart item error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

// ---------- Fallback to shopping.html ----------
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "shopping.html"));
});

// ---------- Start ----------
app.listen(port, () => console.log(`🚀 Server running at http://localhost:${port}`));
