"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getFeaturedEvents } from "@/data/events";
import EventCard from "@/components/events/EventCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FeaturedEvents() {
  const featured = getFeaturedEvents().slice(0, 4);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Events"
          subtitle="Handpicked For You"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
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
