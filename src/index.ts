import { fetchEvents } from "./fetcher.js";
import { renderEvents } from "./renderer.js";

async function init() {
  try {
    const events = await fetchEvents();
    console.log("Loaded Events:", events);
    renderEvents(events);
  } catch (err) {
    console.error("Error loading events:", err);
  }
}

init();
