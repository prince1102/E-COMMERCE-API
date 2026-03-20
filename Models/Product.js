import mongoose from "mongoose";

// ✅ Product Schema (open schema for flexibility)
const productSchema = new mongoose.Schema({}, { strict: false });

export const Product = mongoose.model("Product", productSchema);
