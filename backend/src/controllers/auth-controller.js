import User from "../models/user-model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 1. Kayıt Ol (POST /auth/register)
export async function register(req, res, next) {
    try {
        const { name, email, password } = req.body ?? {};

        if (!name?.trim() || !email?.trim() || !password) {
            return res.status(400).json({ error: { message: "Name, email and password are required" } });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: { message: "Password must be at least 6 characters long" } });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Bu e-posta ile kayıtlı kullanıcı var mı? -> 409 Conflict
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({ error: { message: "Email already in use" } });
        }

        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash
        });

        return res.status(201).json(newUser);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ error: { message: "Email already exists" } });
        }
        next(err);
    }
}

// 2. Giriş Yap (POST /auth/login)
export async function login(req, res, next) {
    try {
        const { email, password } = req.body ?? {};

        if (!email?.trim() || !password) {
            return res.status(400).json({ error: { message: "Email and password are required" } });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() });

        if (!user) {
            return res.status(401).json({ error: { message: "Invalid email or password" } });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ error: { message: "Invalid email or password" } });
        }

        const payload = { sub: user._id };
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        });

        return res.status(200).json({
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (err) {
        next(err);
    }
}