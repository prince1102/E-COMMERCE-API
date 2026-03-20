import express from "express";
import mongoose from "mongoose";
import { config } from "dotenv";
import userRouter from "./Routes/user.js";
import productRouter from "./Routes/product.js";
import cartRouter from "./Routes/cart.js";

// Express app setup
const app = express();

// Middleware to read JSON data
app.use(express.json());

// ✅ Load .env file
config({ path: ".env" });

// ✅ Routes
app.use("/api/user", userRouter); // user routes
app.use("/api/product", productRouter); // product routes
app.use("/api/cart", cartRouter); // cart routes

// ✅ Home route (just for testing)
app.get("/", (req, res) => {
  res.json({ message: "🏠 Home Route Working Fine!" });
});

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "E_Commerce_API",
  })
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// ✅ Start Server
const port = process.env.PORT || 5000;
app.listen(port, () =>
  console.log(`🚀 Server running on http://localhost:${port}`)
);
