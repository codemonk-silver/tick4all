import { Event } from "@/types";

export function filterEvents(
  events: Event[],
  searchQuery: string,
  category: string,
  location: string,
  minPrice: number,
  maxPrice: number,
  dateFilter: string,
  featuredOnly: boolean
): Event[] {
  return events.filter((event) => {
    const matchesSearch =
      !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !category || category === "All" || event.category === category;

    const matchesLocation =
      !location || location === "All" || event.location.includes(location);

    const minTicketPrice = Math.min(...event.tickets.map((t) => t.price));
    const matchesPrice =
      minTicketPrice >= minPrice && minTicketPrice <= maxPrice;

    const matchesDate = !dateFilter || event.date.includes(dateFilter);

    const matchesFeatured = !featuredOnly || event.featured;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation &&
      matchesPrice &&
      matchesDate &&
      matchesFeatured
    );
  });
}

export function sortEvents(
  events: Event[],
  sortBy: string
): Event[] {
  const sorted = [...events];
  switch (sortBy) {
    case "price-low":
      return sorted.sort(
        (a, b) =>
          Math.min(...a.tickets.map((t) => t.price)) -
          Math.min(...b.tickets.map((t) => t.price))
      );
    case "price-high":
      return sorted.sort(
        (a, b) =>
          Math.min(...b.tickets.map((t) => t.price)) -
          Math.min(...a.tickets.map((t) => t.price))
      );
    case "featured":
      return sorted.sort(
        (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
      );
    case "upcoming":
      return sorted;
    default:
      return sorted;
  }
}
