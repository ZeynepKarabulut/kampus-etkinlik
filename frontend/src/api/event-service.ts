import type { CampusEvent, Category, EventFormData } from "../types/campus-event";
import { inputToApiDate } from "../utils/format-date";
import { api } from "./client";

export interface EventQueryParams {
  search?: string;
  category?: Category | "";
}

function toApiPayload(data: EventFormData) {
  return {
    title: data.title.trim(),
    category: data.category,
    date: inputToApiDate(data.date),
    time: data.time,
    location: data.location.trim(),
    capacity: Number(data.capacity),
    description: data.description.trim(),
    ...(data.image ? { image: data.image } : {})
  };
}

export async function getEvents(params?: EventQueryParams): Promise<CampusEvent[]> {
  const query: Record<string, string> = {};
  if (params?.search && params.search.trim() !== "") {
    query.search = params.search.trim();
  }
  if (params?.category) {
    query.category = params.category;
  }

  const response = await api.get<CampusEvent[]>("/events", { params: query });
  return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await api.get<CampusEvent[]>("/events/upcoming");
  return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await api.get<CampusEvent>(`/events/${id}`);
  return response.data;
}

export async function createEvent(data: EventFormData): Promise<CampusEvent> {
  const response = await api.post<CampusEvent>("/events", toApiPayload(data));
  return response.data;
}

export async function updateEvent(
  id: string,
  data: EventFormData
): Promise<CampusEvent> {
  const response = await api.put<CampusEvent>(`/events/${id}`, toApiPayload(data));
  return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await api.delete(`/events/${id}`);
}