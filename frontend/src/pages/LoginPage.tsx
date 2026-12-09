import { Link, useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventContext";
import type { EventFormData } from "../types/campus-event";
import { findEventById } from "../utils/filter-events";

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { events, updateEvent } = useEvents();
  const navigate = useNavigate();

  const event = findEventById(events, id ?? "");

  if (!event) {
    return (
      <div className="container" style={{ padding: "40px", textAlign: "center" }}>
        <h2>Etkinlik Bulunamadı</h2>
        <p style={{ margin: "20px 0" }}>
          Düzenlemek istediğiniz etkinlik bulunamadı.
        </p>
        <Link to="/admin" className="btn">
          Yönetime Dön
        </Link>
      </div>
    );
  }

  const initialData: EventFormData = {
    title: event.title,
    category: event.category,
    date: event.date,
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
    image: event.image
  };

  function handleUpdate(data: EventFormData) {
    updateEvent(event!.id, data);
    navigate("/admin");
  }

  return (
    <div className="container">
      <Link
        to="/admin"
        style={{
          color: "var(--renk-ana)",
          textDecoration: "none",
          display: "inline-block",
          marginBottom: "16px",
          fontWeight: "bold"
        }}
      >
        ← Yönetime Dön
      </Link>
      <EventForm
        title="Etkinlik Güncelle"
        initialData={initialData}
        submitLabel="Değişiklikleri Kaydet"
        onSubmit={handleUpdate}
      />
    </div>
  );
}