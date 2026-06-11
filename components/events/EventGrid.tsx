"use client";

import { motion } from "framer-motion";
import { Event } from "@/types";
import EventCard from "./EventCard";

interface EventGridProps {
  events: Event[];
  emptyMessage?: string;
}

export default function EventGrid({ events, emptyMessage = "No events found." }: EventGridProps) {
  if (events.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-20"
      >
        <div className="text-6xl mb-4">&#128269;</div>
        <h3 className="text-xl font-bold text-white mb-2">{emptyMessage}</h3>
        <p className="text-[#A1A1AA]">Try changing your search or filter.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {events.map((event, index) => (
        <EventCard key={event.id} event={event} index={index} />
      ))}
    </div>
  );
}
