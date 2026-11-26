// server.js
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const User = require("./models/User");
const Product = require("./models/Product");
const Cart = require("./models/Cart");

const app = express();
const port = 8080;

// ---------- Middleware ----------
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serve frontend files

// ---------- DB Connection ----------
mongoose
  .connect("mongodb://localhost:27017/shopping_app")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ---------- Auth Routes ----------
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const user = new User({ name, email, password }); // (Plain text for simplicity)
    await user.save();
    return res.status(201).json({ message: "Signup successful", user });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

app.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    return res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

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
