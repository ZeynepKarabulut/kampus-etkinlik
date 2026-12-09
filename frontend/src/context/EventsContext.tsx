import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";
import {
  createEvent as createEventApi,
  deleteEvent as deleteEventApi,
  getEvents as getEventsApi,
  updateEvent as updateEventApi,
  type EventQueryParams
} from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, EventFormData } from "../types/campus-event";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  fetchEvents: (params?: EventQueryParams) => Promise<void>;
  addEvent: (data: EventFormData) => Promise<CampusEvent>;
  updateEvent: (id: string, data: EventFormData) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const fetchEvents = useCallback(async (params?: EventQueryParams) => {
    setLoading(true);
    setError("");
    try {
      const data = await getEventsApi(params);
      setEvents(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  async function addEvent(data: EventFormData): Promise<CampusEvent> {
    const created = await createEventApi(data);
    setEvents((prev) => [...prev, created]);
    return created;
  }

  async function updateEvent(
    id: string,
    data: EventFormData
  ): Promise<CampusEvent> {
    const updated = await updateEventApi(id, data);
    setEvents((prev) => prev.map((item) => (item._id === id ? updated : item)));
    return updated;
  }

  async function deleteEvent(id: string): Promise<void> {
    await deleteEventApi(id);
    setEvents((prev) => prev.filter((item) => item._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{
        events,
        loading,
        error,
        fetchEvents,
        addEvent,
        updateEvent,
        deleteEvent
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const ctx = useContext(EventsContext);
  if (!ctx) {
    throw new Error("EventsProvider bulunamadı!");
  }
  return ctx;
}