import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";
import type { CampusEvent } from "../types/campus-event";

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let active = true;

    async function loadDetail() {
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

    void loadDetail();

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
          <Link to="/events" className="btn">
            Etkinliklere Geri Dön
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
          Aradığınız etkinlik bulunamadı.
        </p>
        <Link to="/events" className="btn">
          Etkinliklere Geri Dön
        </Link>
      </div>
    );
  }

  return <EventDetail event={event} />;
}