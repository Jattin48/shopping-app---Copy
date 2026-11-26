const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: false }, // URL or relative path under /public/images
    description: { type: String, default: "" },
    category: { type: String, default: "General" }
});
exports.productSchema = productSchema;
