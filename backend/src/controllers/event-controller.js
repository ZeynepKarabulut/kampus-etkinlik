import Event from "../models/event-model.js";
import mongoose from "mongoose";
import { todayStart } from "../utils/date.js";

function notFound(res) {
    return res.status(404).json({ error: { message: "Event not found" } });
}

const KORUNAN_ALANLAR = ["_id", "owner", "createdAt", "updatedAt", "__v"];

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
        res.json(events);
    } catch (err) {
        next(err);
    }
}

// Yaklaşan etkinlikler (GET /events/upcoming)
export async function getUpcomingEvents(req, res, next) {
    try {
        const events = await Event.find({
            date: { $gte: todayStart() }
        }).sort({ date: 1 });
        res.json(events);
    } catch (err) {
        next(err);
    }
}

// Yeni etkinlik ekle (POST /events)
export async function addEvent(req, res, next) {
    try {
        const eventData = {
            ...req.body,
            owner: req.user.id
        };

        const newEvent = await Event.create(eventData);
        return res.status(201).json(newEvent);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ error: { message: error.message } });
        }
        next(error);
    }
}

// Tekil etkinlik getir (GET /events/:id)
export async function getEvent(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
        const event = await Event.findById(req.params.id).exec();
        if (!event) return notFound(res);
        res.json(event);
    } catch (error) {
        next(error);
    }
}

// Etkinlik Güncelleme (PATCH /events/:id)
export async function updateEvent(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

        const event = await Event.findById(req.params.id);
        if (!event) {
            return notFound(res);
        }

        if (!event.owner || event.owner.toString() !== req.user.id.toString()) {
            return res.status(403).json({ error: { message: "You do not have permission to update this event" } });
        }

        const updates = { ...(req.body ?? {}) };
        for (const alan of KORUNAN_ALANLAR) {
            delete updates[alan];
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        return res.status(200).json(updatedEvent);
    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({ error: { message: error.message } });
        }
        next(error);
    }
}

// Etkinlik Silme (DELETE /events/:id)
export async function deleteEvent(req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

        const event = await Event.findById(req.params.id);
        if (!event) {
            return notFound(res);
        }

        if (!event.owner || event.owner.toString() !== req.user.id.toString()) {
            return res.status(403).json({ error: { message: "You do not have permission to delete this event" } });
        }

        await Event.findByIdAndDelete(req.params.id);
        return res.status(204).send();
    } catch (error) {
        next(error);
    }
}