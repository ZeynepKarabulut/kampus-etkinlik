import Event from "../models/event-model.js";
import mongoose from "mongoose";
import { todayStart } from "../utils/date.js";

function notFound(res) {
    return res.status(404).json({ error: { message: "Event not found" } });
}

function getUserId(req) {
    return req.user?.id ?? req.user?._id;
}

const KORUNAN_ALANLAR = ["_id", "owner", "createdAt", "updatedAt", "__v"];

function sanitizeBody(body) {
    const clean = { ...(body ?? {}) };
    for (const alan of KORUNAN_ALANLAR) {
        delete clean[alan];
    }
    return clean;
}

// Tüm etkinlikleri listele ve filtrele (GET /events)
export async function listEvents(req, res, next) {
    try {
        const { category, search } = req.query;
        const filter = {};
        if (category) filter.category = category;
        if (search) {
            const guvenli = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.title = { $regex: guvenli, $options: "i" };
        }
        const events = await Event.find(filter).sort({ date: 1 });
        return res.json(events);
    } catch (err) {
        return next(err);
    }
}

// Yaklaşan etkinlikler (GET /events/upcoming)
export async function getUpcomingEvents(req, res, next) {
    try {
        const events = await Event.find({
            date: { $gte: todayStart() }
        }).sort({ date: 1 });
        return res.json(events);
    } catch (err) {
        return next(err);
    }
}

// Yeni etkinlik ekle (POST /events)
export async function addEvent(req, res, next) {
    try {
        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ error: { message: "Unauthorized" } });
        }

        const eventData = {
            ...sanitizeBody(req.body),
            owner: userId
        };

        const newEvent = await Event.create(eventData);
        return res.status(201).json(newEvent);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ error: { message: error.message } });
        }
        return next(error);
    }
}

// Tekil etkinlik getir (GET /events/:id)
export async function getEvent(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
        const event = await Event.findById(req.params.id).exec();
        if (!event) return notFound(res);
        return res.json(event);
    } catch (error) {
        return next(error);
    }
}

// Etkinlik Güncelleme (PATCH /events/:id)
export async function updateEvent(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ error: { message: "Unauthorized" } });
        }

        const event = await Event.findById(req.params.id);
        if (!event) {
            return notFound(res);
        }

        if (!event.owner || event.owner.toString() !== userId.toString()) {
            return res.status(403).json({
                error: { message: "You do not have permission to update this event" }
            });
        }

        const updates = sanitizeBody(req.body);
        Object.assign(event, updates);
        await event.save();

        return res.status(200).json(event);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ error: { message: error.message } });
        }
        return next(error);
    }
}

// Etkinlik Silme (DELETE /events/:id)
export async function deleteEvent(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

        const userId = getUserId(req);
        if (!userId) {
            return res.status(401).json({ error: { message: "Unauthorized" } });
        }

        const event = await Event.findById(req.params.id);
        if (!event) {
            return notFound(res);
        }

        if (!event.owner || event.owner.toString() !== userId.toString()) {
            return res.status(403).json({
                error: { message: "You do not have permission to delete this event" }
            });
        }

        await event.deleteOne();
        return res.status(204).send();
    } catch (error) {
        return next(error);
    }
}