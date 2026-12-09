import { useState } from "react";
import { Link } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { formatDate } from "../utils/format-date";

export default function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, title: string) {
    if (
      !window.confirm(`"${title}" etkinliğini silmek istediğinizden emin misiniz?`)
    ) {
      return;
    }

    setActionError("");
    setDeletingId(id);
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="container">
      <div style={{ marginBottom: "16px" }}>
        <Link to="/admin/new" className="btn">
          + Yeni etkinlik
        </Link>
      </div>

      {actionError && (
        <p role="alert" className="hata-metni" style={{ marginBottom: "16px" }}>
          {actionError}
        </p>
      )}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p role="alert" className="hata-metni">
          {error}
        </p>
      ) : events.length === 0 ? (
        <p>Henüz etkinlik yok.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => {
              const isOwner = Boolean(user && event.owner === user._id);

              return (
                <tr key={event._id}>
                  <td data-baslik="Etkinlik">{event.title}</td>
                  <td data-baslik="Tarih">{formatDate(event.date)}</td>
                  <td data-baslik="Kategori">{event.category}</td>
                  <td data-baslik="İşlemler" className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          to={`/admin/${event._id}/edit`}
                          className="btn btn-edit"
                        >
                          Düzenle
                        </Link>
                        <button
                          type="button"
                          className="btn btn-delete"
                          disabled={deletingId === event._id}
                          onClick={() => handleDelete(event._id, event.title)}
                        >
                          {deletingId === event._id ? "Siliniyor..." : "Sil"}
                        </button>
                      </>
                    ) : (
                      <span>Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}