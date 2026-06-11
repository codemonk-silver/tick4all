"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Ticket, ArrowRight } from "lucide-react";
import { Event } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import Badge from "@/components/ui/Badge";

interface EventCardProps {
  event: Event;
  index?: number;
}

export default function EventCard({ event, index = 0 }: EventCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const minPrice = Math.min(...event.tickets.map((t) => t.price));

  const statusColors = {
    Available: "success" as const,
    "Sold Out": "danger" as const,
    Limited: "gold" as const,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-[#171728] rounded-2xl overflow-hidden border border-[#2A2A3D] hover:border-[#F5B301]/30 transition-all duration-500 card-glow"
    >
      {/* Image */}
      <Link href={`/events/${event.slug}`} className="block relative aspect-[4/3] overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#11111F] animate-pulse" />
        )}
        <img
          src={event.image}
          alt={event.title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171728] via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="gold">{event.category}</Badge>
          {event.featured && <Badge variant="purple">Featured</Badge>}
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant={statusColors[event.status]}>{event.status}</Badge>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link href={`/events/${event.slug}`}>
          <h3 className="text-lg font-bold text-white group-hover:text-[#F5B301] transition-colors line-clamp-1 mb-2">
            {event.title}
          </h3>
        </Link>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-[#A1A1AA] text-sm">
            <Calendar className="w-4 h-4 text-[#F5B301]" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2 text-[#A1A1AA] text-sm">
            <MapPin className="w-4 h-4 text-[#F5B301]" />
            <span className="line-clamp-1">{event.venue}, {event.location}</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#A1A1AA] text-xs">From</span>
            <span className="text-xl font-bold text-[#F5B301] ml-1">{formatCurrency(minPrice)}</span>
          </div>
          <Link
            href={`/events/${event.slug}`}
            className="flex items-center gap-1 px-4 py-2 bg-[#2A2A3D] text-white text-sm font-medium rounded-xl hover:bg-[#F5B301] hover:text-[#080812] transition-all group/btn"
          >
            <Ticket className="w-4 h-4" />
            <span>Buy</span>
            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
