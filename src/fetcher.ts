import { EventItem } from "./types.js";

export async function fetchEvents(): Promise<EventItem[]> {
  const response = await fetch("events.json");
  if (!response.ok) {
    throw new Error("Failed to load events");
  }
  return response.json();
}
