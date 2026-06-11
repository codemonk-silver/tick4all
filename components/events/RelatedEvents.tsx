"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Event } from "@/types";
import EventCard from "./EventCard";

interface RelatedEventsProps {
  events: Event[];
}

export default function RelatedEvents({ events }: RelatedEventsProps) {
  if (events.length === 0) return null;

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Related Events</h2>
            <div className="mt-2 h-1 w-16 bg-gradient-to-r from-[#F5B301] to-[#7C3AED] rounded-full" />
          </div>
          <Link
            href="/events"
            className="flex items-center gap-1 text-[#F5B301] text-sm font-medium hover:gap-2 transition-all"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
