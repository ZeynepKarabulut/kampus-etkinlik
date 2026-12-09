import { Link, useNavigate } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventContext";
import type { EventFormData } from "../types/campus-event";

const INITIAL_DATA: EventFormData = {
  title: "",
  category: "Seminer",
  date: "",
  time: "",
  location: "",
  capacity: "50",
  description: ""
};

export default function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  function handleCreate(data: EventFormData) {
    addEvent(data);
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
        title="Yeni Etkinlik Ekle"
        initialData={INITIAL_DATA}
        submitLabel="Kaydet"
        onSubmit={handleCreate}
      />
    </div>
  );
}