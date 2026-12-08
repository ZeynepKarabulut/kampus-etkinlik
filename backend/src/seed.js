import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/user-model.js";
import Event from "./models/event-model.js";
import { seedEvents } from "./data/events.js";

const seedDB = async () => {
    let exitCode = 0;
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        await User.deleteMany({});
        await Event.deleteMany({});
        console.log("Eski veriler temizlendi.");

        const hashedPassword = await bcrypt.hash("seedpassword123", 10);
        const seedUser = await User.create({
            name: "Seed User",
            email: "seed@kampus.com",
            passwordHash: hashedPassword
        });
        console.log("Seed kullanıcısı oluşturuldu, ID:", seedUser._id);

        const eventsWithOwners = seedEvents.map(event => ({
            ...event,
            owner: seedUser._id
        }));

        const data = await Event.insertMany(eventsWithOwners);
        console.log(`Test verileri MongoDB Atlas veritabanına başarıyla eklendi! Toplam etkinlik: ${data.length}`);
    } catch (err) {
        console.error("Seed hatası:", err);
        exitCode = 1;
    } finally {
        await mongoose.connection.close();
        process.exit(exitCode);
    }
};

seedDB();