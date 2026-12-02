import express from "express";
import { register, login } from "../controllers/auth-controller.js";
import { verifyAuth } from "../middleware/auth.js";
import User from "../models/user-model.js";

const router = express.Router();

// POST /auth/register
router.post("/register", register);

// POST /auth/login
router.post("/login", login);

// GET /auth/me
router.get("/me", verifyAuth, async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: { message: "User not found" } });
        }
        return res.status(200).json(user);
    } catch (err) {
        next(err);
    }
});

export default router;