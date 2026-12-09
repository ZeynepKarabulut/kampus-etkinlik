import { Router } from "express";
import {
    listEvents,
    getUpcomingEvents,
    getEvent,
    addEvent,
    updateEvent,
    deleteEvent,
} from "../controllers/event-controller.js";
import { verifyAuth } from "../middleware/auth.js"; // Auth middleware'ini içeri aktarıyoruz

const router = Router();

// Okuma rotaları serbest (Token istemez)
router.get("/", listEvents);
router.get("/upcoming", getUpcomingEvents);
router.get("/:id", getEvent);

// Yazma, güncelleme ve silme rotaları token ister (verifyAuth eklendi)
router.post("/", verifyAuth, addEvent);
router.patch("/:id", verifyAuth, updateEvent);
router.delete("/:id", verifyAuth, deleteEvent);

export default router;