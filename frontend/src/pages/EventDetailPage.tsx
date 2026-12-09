import { Link, useNavigate, useParams } from "react-router-dom";
import EventDetail from "../components/events/EventDetail";
import { useEvents } from "../context/EventContext";
import { findEventById } from "../utils/filter-events";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { events, deleteEvent } = useEvents();
  const navigate = useNavigate();

  const event = findEventById(events, id ?? "");

  if (!event) {
    return (
      <div className="container" style={{ padding: "40px", textAlign: "center" }}>
        <h2>Etkinlik Bulunamadı</h2>
        <p style={{ margin: "20px 0" }}>
          Aradığınız etkinlik silinmiş veya mevcut değil.
        </p>
        <Link to="/events" className="btn">
          Etkinliklere Geri Dön
        </Link>
      </div>
    );
  }

  function handleDelete() {
    if (!event) return;
    if (
      window.confirm(
        `"${event.title}" etkinliğini silmek istediğinize emin misiniz?`
      )
    ) {
      deleteEvent(event.id);
      navigate("/events");
    }
  }

  return <EventDetail event={event} onDelete={handleDelete} />;
}