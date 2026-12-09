import User from "../models/user-model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

function getJwtSecret() {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET environment variable is required");
    }
    return process.env.JWT_SECRET;
}

// 1. Kayıt Ol (POST /auth/register)
export async function register(req, res, next) {
    try {
        const { name, email, password } = req.body ?? {};

        if (!name?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                error: { message: "Name, email and password are required" }
            });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({
                error: { message: "Password must be at least 6 characters long" }
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Bu e-posta ile kayıtlı kullanıcı var mı? -> 409 Conflict
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({
                error: { message: "Email already in use" }
            });
        }

        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash
        });

        return res.status(201).json({ user: newUser });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                error: { message: "Email already exists" }
            });
        }
        return next(err);
    }
}

// 2. Giriş Yap (POST /auth/login)
export async function login(req, res, next) {
    try {
        const { email, password } = req.body ?? {};

        if (!email?.trim() || typeof password !== "string" || !password) {
            return res.status(400).json({
                error: { message: "Email and password are required" }
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        const isMatch = user
            ? await bcrypt.compare(password, user.passwordHash)
            : false;

        if (!user || !isMatch) {
            return res.status(401).json({
                error: { message: "Invalid email or password" }
            });
        }

        const secret = getJwtSecret();
        const payload = { sub: user._id };
        const token = jwt.sign(payload, secret, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        });

        return res.status(200).json({
            token,
            user: {
                id: user._id,
                _id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (err) {
        return next(err);
    }
}