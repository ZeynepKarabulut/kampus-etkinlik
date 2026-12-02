import User from "../models/user-model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 1. Kayıt Ol (POST /auth/register)
export async function register(req, res, next) {
    try {
        const { name, email, password } = req.body ?? {};

        // Alanlar eksik mi?
        if (!name || !email || !password) {
            return res.status(400).json({ error: { message: "Name, email and password are required" } });
        }

        // Parola 6 karakterden kısa mı?
        if (password.length < 6) {
            return res.status(400).json({ error: { message: "Password must be at least 6 characters long" } });
        }

        // Bu e-posta ile kayıtlı kullanıcı var mı?
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ error: { message: "Email already in use" } }); // Ya da 409
        }

        // Parolayı hash'le (maliyet: 10)
        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        // Kullanıcıyı oluştur
        const newUser = await User.create({
            name,
            email,
            passwordHash
        });

        // 201 Created ile kullanıcıyı döndür (toJSON transform sayesinde passwordHash gizlenecek)
        return res.status(201).json(newUser);
    } catch (err) {
        // Mongoose duplicate key (unique) hatası (E11000) olursa 409 Conflict dönelim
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

        if (!email || !password) {
            return res.status(400).json({ error: { message: "Email and password are required" } });
        }

        // Kullanıcıyı bul
        const user = await User.findOne({ email: email.toLowerCase() });
        
        // Kullanıcı yoksa VEYA parola uymuyorsa AYNI mesajı (401) dön (güvenlik kuralı!)
        if (!user) {
            return res.status(401).json({ error: { message: "Invalid email or password" } });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ error: { message: "Invalid email or password" } });
        }

        // JWT Token üret (payload içine sub olarak id koyuyoruz)
        const payload = { sub: user._id };
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        });

        // Yanıtta contract kurallarına uygun olarak token ve user objesini dönüyoruz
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