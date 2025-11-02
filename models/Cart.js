// models/Cart.js
const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    quantity: { type: Number, required: true, min: 1 }
  },
  { timestamps: true }
);

cartSchema.index({ userId: 1, productId: 1 }, { unique: true });

module.exports = mongoose.models.Cart || mongoose.model("Cart", cartSchema);
