"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { events } from "@/data/events";
import { formatCurrency } from "@/utils/formatCurrency";
import SectionHeading from "@/components/ui/SectionHeading";

export default function UpcomingEvents() {
  const upcoming = events.slice(0, 6);

  return (
    <section className="py-20 bg-[#11111F]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Upcoming Events"
          subtitle="Don't Miss Out"
        />

        <div className="mt-12 space-y-4">
          {upcoming.map((event, index) => {
            const minPrice = Math.min(...event.tickets.map((t) => t.price));
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={`/events/${event.slug}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#F5B301]/30 transition-all"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-[#F5B301] uppercase">{event.category}</span>
                      <span className="text-[#2A2A3D]">|</span>
                      <span className="text-xs text-[#A1A1AA] flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {event.date}
                      </span>
                    </div>
                    <h3 className="text-white font-bold group-hover:text-[#F5B301] transition-colors truncate">
                      {event.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-sm truncate">{event.venue}, {event.location}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[#F5B301] font-bold">{formatCurrency(minPrice)}</div>
                      <div className="text-xs text-[#A1A1AA]">From</div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#2A2A3D] flex items-center justify-center group-hover:bg-[#F5B301] transition-colors">
                      <ArrowRight className="w-4 h-4 text-white group-hover:text-[#080812]" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#2A2A3D] text-white font-medium rounded-xl hover:border-[#F5B301] hover:text-[#F5B301] transition-all"
          >
            View All Events
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
