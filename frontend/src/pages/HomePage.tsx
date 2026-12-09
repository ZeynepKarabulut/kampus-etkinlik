import { Link } from "react-router-dom";
import EventList from "../components/events/EventList";
import { useEvents } from "../context/EventsContext";

export default function HomePage() {
  const { events } = useEvents();
  const featuredEvents = [...events]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 2);

  return (
    <div className="container">
      <h2 style={{ marginBottom: "16px" }}>
        Yaklaşan {featuredEvents.length} Etkinlik
      </h2>
      <EventList events={featuredEvents} />
      <div style={{ marginTop: "24px", textAlign: "center" }}>
        <Link to="/events" className="btn">
          Tüm etkinlikleri gör →
        </Link>
      </div>
    </div>
  );
}