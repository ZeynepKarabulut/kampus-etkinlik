import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
  onDelete: () => void;
}

export default function EventDetail({ event, onDelete }: EventDetailProps) {
  return (
    <div className="container">
      <Link
        to="/events"
        style={{
          color: "var(--renk-ana)",
          textDecoration: "none",
          display: "inline-block",
          marginBottom: "16px",
          fontWeight: "bold"
        }}
      >
        ← Tüm Etkinliklere Dön
      </Link>

      <div className="kart">
        <h2 style={{ marginBottom: "16px" }}>{event.title}</h2>

        {event.image && (
          <figure style={{ marginBottom: "16px" }}>
            <img
              src={event.image}
              alt={`${event.title} afişi`}
              style={{ maxWidth: "100%", height: "auto", borderRadius: "8px" }}
            />
          </figure>
        )}

        <div className="kunye">
          <p>
            <strong>Kategori:</strong> {event.category}
          </p>
          <p>
            <strong>Tarih ve Saat:</strong> {formatDate(event.date)}, {event.time}
          </p>
          <p>
            <strong>Yer:</strong> {event.location}
          </p>
          <p>
            <strong>Kontenjan:</strong> {event.capacity} kişi
          </p>
        </div>

        <h4 style={{ margin: "16px 0 8px" }}>Etkinlik Açıklaması</h4>
        <p style={{ marginBottom: "20px" }}>{event.description}</p>

        <div className="islemler">
          <Link to={`/admin/${event.id}/edit`} className="btn btn-edit">
            Düzenle
          </Link>
          <button
            type="button"
            onClick={onDelete}
            className="btn btn-delete"
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  );
}