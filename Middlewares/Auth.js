import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";

// ✅ Authentication Middleware
export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.header("Auth"); // Token header name = Auth

    if (!token) return res.json({ message: "Please login first" });

    const decoded = jwt.verify(token, process.env.JWT);
    const user = await User.findById(decoded.userId);

    if (!user) return res.json({ message: "User Not Found" });

    req.user = user;
    next();
  } catch (error) {
    res.json({ message: "Invalid Token", error: error.message });
  }
};
