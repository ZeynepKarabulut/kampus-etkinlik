import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventForm from "../components/forms/EventForm";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import { apiToInputDate } from "../utils/format-date";

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;

    async function loadEvent() {
      if (!id) {
        if (active) {
          setError("Kayıt bulunamadı.");
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError("");
      try {
        const data = await getEventById(id);
        if (active) {
          setEvent(data);
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
          setEvent(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadEvent();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: "40px", textAlign: "center" }}>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: "40px", textAlign: "center" }}>
        <p role="alert" className="hata-metni">
          {error}
        </p>
        <div style={{ marginTop: "16px" }}>
          <Link to="/admin" className="btn">
            Yönetime Dön
          </Link>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container" style={{ padding: "40px", textAlign: "center" }}>
        <h2>Etkinlik bulunamadı</h2>
        <p style={{ margin: "20px 0" }}>
          Düzenlemek istediğiniz etkinlik bulunamadı.
        </p>
        <Link to="/admin" className="btn">
          Yönetime Dön
        </Link>
      </div>
    );
  }

  if (!user || event.owner !== user._id) {
    return (
      <div className="container" style={{ padding: "40px", textAlign: "center" }}>
        <p role="alert" className="hata-metni">
          Bu etkinlik size ait değil.
        </p>
        <div style={{ marginTop: "16px" }}>
          <Link to="/admin" className="btn">
            Yönetime Dön
          </Link>
        </div>
      </div>
    );
  }

  const initialData: EventFormData = {
    title: event.title,
    category: event.category,
    date: apiToInputDate(event.date),
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
    image: event.image
  };

  async function handleUpdate(data: EventFormData): Promise<void> {
    await updateEvent(event!._id, data);
    navigate("/admin");
  }

  return (
    <div className="container">
      <div className="kart" style={{ maxWidth: "600px", margin: "24px auto" }}>
        <h2 style={{ marginBottom: "16px" }}>Etkinliği Düzenle</h2>
        <EventForm
          initialData={initialData}
          submitLabel="Değişiklikleri Kaydet"
          onSubmit={handleUpdate}
        />
      </div>
    </div>
  );
}