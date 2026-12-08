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

        const passwordHash = await bcrypt.hash("seedpassword123", 10);
        const seedUser = await User.create({
            name: "Seed User",
            email: "seed@kampus.com",
            passwordHash
        });

        const eventsWithOwners = seedEvents.map(({ id, ...event }) => ({
            ...event,
            owner: seedUser._id
        }));

        await Event.insertMany(eventsWithOwners);
    } catch (err) {
        console.error("Seed hatası:", err);
        exitCode = 1;
    } finally {
        await mongoose.connection.close();
        process.exit(exitCode);
    }
};

seedDB();