import express from "express";
import { login, register } from "../Controllers/user.js";

const router = express.Router();

// ✅ Register User
// @api - POST /api/user/register
router.post("/register", register);

// ✅ Login User
// @api - POST /api/user/login
router.post("/login", login);

export default router;
