import { useState } from "react";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import { useEvents } from "../context/EventsContext";
import type { Category } from "../types/campus-event";
import { filterByCategory, searchEvents } from "../utils/filter-events";

export default function EventsPage() {
  const { events } = useEvents();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "">("");

  const filteredEvents = filterByCategory(
    searchEvents(events, searchTerm),
    selectedCategory
  );

  return (
    <div className="container">
      <EventFilter
        searchText={searchTerm}
        category={selectedCategory}
        onSearchChange={setSearchTerm}
        onCategoryChange={setSelectedCategory}
      />

      <p style={{ margin: "12px 0", fontWeight: "500" }}>
        {filteredEvents.length} etkinlik listeleniyor.
      </p>

      <EventList
        events={filteredEvents}
        emptyText="Aranan kriterlere uygun etkinlik bulunamadı."
      />
    </div>
  );
}