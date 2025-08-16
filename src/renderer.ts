import { EventItem } from "./types.js";

export function renderEvents(events: EventItem[]): void {
  const container = document.getElementById("timeline");
  if (!container) return;

  container.innerHTML = "";
  events.forEach(event => {
    const article = document.createElement("article");
    article.innerHTML = `
      <h3>${event.year} - ${event.title}</h3>
      <p>${event.description}</p>
      <img src="${event.imageURL}" alt="${event.title}" />
    `;
    container.appendChild(article);
  });
}
