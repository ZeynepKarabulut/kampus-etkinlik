import dotenv from "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user-model.js";
import Event from "./models/event-model.js";
import { seedEvents } from "./data/events.js"; // Senin dosyadaki isim seedEvents olduğu için koruduk

const seedDB = async () => {
    try {
        // Veritabanı bağlantısı zaten varsa çalışır, yoksa dotenv ile bağlanır
        await mongoose.connect(process.env.MONGODB_URI);

        // 1. Önce eski kullanıcıları ve etkinlikleri temizle
        await User.deleteMany({});
        await Event.deleteMany({});
        console.log("Eski veriler temizlendi.");

        // 2. Etkinliklerin sahibi olacak bir tane örnek kullanıcı oluştur
        const hashedPassword = await bcrypt.hash("seedpassword123", 10);
        const seedUser = await User.create({
            name: "Seed User",
            email: "seed@kampus.com",
            passwordHash: hashedPassword
        });
        console.log("Seed kullanıcısı oluşturuldu, ID:", seedUser._id);

        // 3. Örnek etkinliklerin her birine bu kullanıcının ID'sini (owner) ekle
        const eventsWithOwners = seedEvents.map(event => ({
            ...event,
            owner: seedUser._id // Zorunlu olan owner alanını dolduruyoruz
        }));

        // 4. Etkinlikleri veritabanına kaydet
        const data = await Event.insertMany(eventsWithOwners);
        console.log(`Test verileri MongoDB Atlas veritabanına başarıyla eklendi! Toplam etkinlik: ${data.length}`);

    } catch (err) {
        console.error("Seed hatası:", err);
    } finally {
        // İşlem bitince bağlantıyı kapat ve çık
        await mongoose.connection.close();
        process.exit();
    }
};

seedDB();