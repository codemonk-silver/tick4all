"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, ArrowRight, Flame } from "lucide-react";
import { getTrendingEvents } from "@/data/events";
import EventCard from "@/components/events/EventCard";

export default function TrendingEvents() {
  const trending = getTrendingEvents().slice(0, 4);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-[#EF4444]" />
              <span className="text-[#EF4444] text-sm font-medium uppercase tracking-wider">Trending Now</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">What Everyone's Booking</h2>
            <div className="mt-2 h-1 w-16 bg-gradient-to-r from-[#EF4444] to-[#F5B301] rounded-full" />
          </div>
          <Link
            href="/events"
            className="hidden sm:flex items-center gap-1 text-[#F5B301] text-sm font-medium hover:gap-2 transition-all"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
