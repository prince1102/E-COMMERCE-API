import express from "express";
import {
  addProduct,
  deleteProductById,
  getAllProducts,
  getProductById,
  updateProductById,
} from "../Controllers/product.js";

const router = express.Router();

// ✅ Add Product
router.post("/add", addProduct);

// ✅ Get All Products
router.get("/all", getAllProducts);

// ✅ Get Product By ID
router.get("/:id", getProductById);

// ✅ Update Product
router.put("/:id", updateProductById);

// ✅ Delete Product
router.delete("/:id", deleteProductById);

export default router;
