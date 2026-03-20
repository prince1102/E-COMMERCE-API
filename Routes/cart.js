import express from "express";
import {
  addToCart,
  clearCart,
  decreaseProductQty,
  removeProductFromCart,
  userCart,
} from "../Controllers/cart.js";
import { isAuthenticated } from "../Middlewares/Auth.js";

const router = express.Router();

// ✅ Add to Cart
router.post("/add", isAuthenticated, addToCart);

// ✅ Get User Cart
router.get("/user", isAuthenticated, userCart);

// ✅ Remove Product
router.delete("/remove/:productId", isAuthenticated, removeProductFromCart);

// ✅ Clear Cart
router.delete("/clear", isAuthenticated, clearCart);

// ✅ Decrease Product Quantity
router.post("/decrease", isAuthenticated, decreaseProductQty);

export default router;
