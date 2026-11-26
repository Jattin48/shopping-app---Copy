// seed.js
const mongoose = require("mongoose");
const Product = require("./models/Product");

// MongoDB connection URI
const MONGODB_URI = "mongodb://localhost:27017/shopping_app";

const products = [
  // Electronics
  {
    name: "Wireless Headphones",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1518441982127-5d63e1f1d5d8?q=80&w=800",
    description: "Comfortable over-ear wireless headphones with deep bass.",
    category: "Electronics"
  },
  {
    name: "Smart Watch",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1556403312-5f97b97ae86b?q=80&w=800",
    description: "Track your heart rate, steps, and notifications.",
    category: "Electronics"
  },
  {
    name: "Gaming Laptop",
    price: 1099.99,
    image: "https://images.unsplash.com/photo-1587202372775-9890b9b6ef7f?q=80&w=800",
    description: "Powerful gaming laptop with RTX graphics card.",
    category: "Electronics"
  },
  {
    name: "Bluetooth Speaker",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?q=80&w=800",
    description: "Portable speaker with rich sound and waterproof design.",
    category: "Electronics"
  },

  // Fashion
  {
    name: "Running Shoes",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
    description: "Lightweight and breathable running shoes.",
    category: "Fashion"
  },
  {
    name: "Denim Jacket",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1520975922071-a569514d4e52?q=80&w=800",
    description: "Stylish denim jacket for casual wear.",
    category: "Fashion"
  },
  {
    name: "Sunglasses",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800",
    description: "UV-protected sunglasses with sleek design.",
    category: "Fashion"
  },
  {
    name: "Leather Wallet",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1612817159949-5d8dd2e8f79b?q=80&w=800",
    description: "Durable genuine leather wallet.",
    category: "Accessories"
  },

  // Accessories
  {
    name: "Backpack",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1514477917009-389c76a86b68?q=80&w=800",
    description: "Durable backpack with multiple compartments.",
    category: "Accessories"
  },
  {
    name: "Wristband Fitness Tracker",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1587486913049-b8fbfbac4f2b?q=80&w=800",
    description: "Affordable fitness tracker with step counter.",
    category: "Accessories"
  },

  // Home & Kitchen
  {
    name: "Coffee Maker",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800",
    description: "Brew delicious coffee at home in minutes.",
    category: "Home & Kitchen"
  },
  {
    name: "Air Fryer",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1587206666809-0310c931db27?q=80&w=800",
    description: "Cook healthier meals with little to no oil.",
    category: "Home & Kitchen"
  },
  {
    name: "Dinnerware Set",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1601050690591-7bce7a0e317b?q=80&w=800",
    description: "16-piece dinnerware set for family meals.",
    category: "Home & Kitchen"
  },
  {
    name: "Vacuum Cleaner",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1598300187921-6a0fdf83376a?q=80&w=800",
    description: "High suction power vacuum cleaner for home cleaning.",
    category: "Home & Kitchen"
  }
];

(async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ MongoDB connected for seeding");

    await Product.deleteMany({});
    console.log("🧹 Cleared existing products");

    await Product.insertMany(products);
    console.log(`🌱 Seeded ${products.length} products`);

    await mongoose.disconnect();
    console.log("🔌 Disconnected");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
})();