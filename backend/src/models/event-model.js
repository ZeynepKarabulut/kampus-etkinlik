import mongoose from "mongoose";
import { formatDate, parseDate } from "../utils/date.js";

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    date: { type: Date, required: true, set: parseDate, get: formatDate },
    location: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Seminer", "Atölye", "Konferans", "Teknik Gezi", "Söyleşi"]
    },
    capacity: { type: Number, required: true, min: 1 },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true,
    toJSON: { getters: true },
    id: false
  }
);

export default mongoose.model("Event", eventSchema, "events");