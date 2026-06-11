import { notFound } from "next/navigation";
import { events, getRelatedEvents } from "@/data/events";
import EventDetailsClient from "@/components/events/EventDetailsClient";

export async function generateStaticParams() {
  return events.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);
  if (!event) {
    return {
      title: "Event Not Found | Tick4All",
    };
  }
  return {
    title: `${event.title} | Tick4All`,
    description: `Book tickets for ${event.title} through WhatsApp or Email. View ticket prices, venue, date, time, and event details.`,
  };
}

export default async function EventDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  const related = getRelatedEvents(event.slug, event.category);

  return <EventDetailsClient event={event} related={related} />;
}