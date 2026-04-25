import express from "express";
import { getMe, loginUser, registerUser } from "../controllers/authControllers.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protectRoute, getMe);

export default router;
