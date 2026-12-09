import { createContext, useContext, useState, type ReactNode } from "react";
import { events as initialEvents } from "../data/events";
import type {
  CampusEvent,
  Category,
  EventFormData
} from "../types/campus-event";

interface EventContextValue {
  events: CampusEvent[];
  addEvent: (data: EventFormData) => void;
  updateEvent: (id: string, data: EventFormData) => void;
  deleteEvent: (id: string) => void;
}

const EventContext = createContext<EventContextValue | null>(null);

export function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>(initialEvents);

  function addEvent(data: EventFormData) {
    const newEvent: CampusEvent = {
      id: `event-${Date.now()}`,
      title: data.title.trim(),
      category: data.category as Category,
      date: data.date,
      time: data.time,
      location: data.location.trim(),
      capacity: Number(data.capacity),
      description: data.description.trim(),
      ...(data.image ? { image: data.image } : {})
    };
    setEvents((prev) => [...prev, newEvent]);
  }

  function updateEvent(id: string, data: EventFormData) {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === id
          ? {
              ...e,
              title: data.title.trim(),
              category: data.category as Category,
              date: data.date,
              time: data.time,
              location: data.location.trim(),
              capacity: Number(data.capacity),
              description: data.description.trim()
            }
          : e
      )
    );
  }

  function deleteEvent(id: string) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <EventContext.Provider
      value={{ events, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventContext);
  if (!value) {
    throw new Error("EventProvider bulunamadı!");
  }
  return value;
}