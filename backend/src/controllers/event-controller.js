import Event from "../models/event-model.js";
import mongoose from "mongoose";
import { todayStart } from "../utils/date.js";

function notFound(res) {
    return res.status(404).json({ error: { message: "Event not found" } });
}

const KORUNAN_ALANLAR = ["_id", "createdAt", "updatedAt", "__v"];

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
        return res.status(400).json({ error: { message: error.message } });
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

// 1. Etkinlik Güncelleme (PATCH /events/:id)
export async function updateEvent(req, res, next) {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ error: { message: "Event not found" } });
        }

        // Sahiplik kontrolü (ObjectId ve String karşılaştırması için .toString() kullanıyoruz)
        if (event.owner.toString() !== req.user.id) {
            return res.status(403).json({ error: { message: "You do not have permission to update this event" } });
        }

        // Güncelleme işlemi (Sprint 9'dan kalan mantıkla, owner alanının değiştirilemediğinden emin olarak)
        // ... güncelleme kodların ...
    } catch (error) {
        return res.status(400).json({ error: { message: error.message } });
    }
}

// 2. Etkinlik Silme (DELETE /events/:id)
export async function deleteEvent(req, res, next) {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ error: { message: "Event not found" } });
        }

        if (event.owner.toString() !== req.user.id) {
            return res.status(403).json({ error: { message: "You do not have permission to delete this event" } });
        }

        await Event.findByIdAndDelete(req.params.id);
        return res.status(204).send(); // Başarılı silme durumunda 204 No Content
    } catch (error) {
        return res.status(400).json({ error: { message: error.message } });
    }
}
