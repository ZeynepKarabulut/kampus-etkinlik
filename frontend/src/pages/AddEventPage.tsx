import { useNavigate } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import type { EventFormData } from "../types/campus-event";

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  async function handleCreate(data: EventFormData): Promise<void> {
    await addEvent(data);
    navigate("/admin");
  }

  return (
    <div className="container">
      <div className="kart" style={{ maxWidth: "600px", margin: "24px auto" }}>
        <h2 style={{ marginBottom: "16px" }}>Yeni Etkinlik Ekle</h2>
        <EventForm submitLabel="Etkinlik Ekle" onSubmit={handleCreate} />
      </div>
    </div>
  );
}