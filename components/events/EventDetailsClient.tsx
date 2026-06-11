"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar, Clock, MapPin, Building2, AlertCircle,
  CheckCircle, Ticket, ArrowLeft, ChevronRight, Sparkles
} from "lucide-react";
import { Event } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import BookingModal from "@/components/booking/BookingModal";
import RelatedEvents from "@/components/events/RelatedEvents";
import Badge from "@/components/ui/Badge";

interface EventDetailsClientProps {
  event: Event;
  related: Event[];
}

export default function EventDetailsClient({ event, related }: EventDetailsClientProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const minPrice = Math.min(...event.tickets.map((t) => t.price));

  const statusColors = {
    Available: "success" as const,
    "Sold Out": "danger" as const,
    Limited: "gold" as const,
  };

  return (
    <div className="min-h-screen pt-20 pb-10">
      {/* Hero Banner */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        {!imageLoaded && <div className="absolute inset-0 bg-[#11111F] animate-pulse" />}
        <img
          src={event.image}
          alt={event.title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover ${imageLoaded ? "opacity-100" : "opacity-0"} transition-opacity`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080812] via-[#080812]/50 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/events"
                className="inline-flex items-center gap-1 text-[#A1A1AA] text-sm hover:text-[#F5B301] transition-colors mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Events
              </Link>

              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="gold">{event.category}</Badge>
                {event.featured && <Badge variant="purple">Featured</Badge>}
                <Badge variant={statusColors[event.status]}>{event.status}</Badge>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">{event.title}</h1>

              <div className="flex flex-wrap gap-4 text-[#A1A1AA] text-sm">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-[#F5B301]" /> {event.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-[#F5B301]" /> {event.time}</span>
                <span className="flex items-center gap-1"><Building2 className="w-4 h-4 text-[#F5B301]" /> {event.venue}</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-[#F5B301]" /> {event.location}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-xl font-bold text-white mb-3">About This Event</h2>
              <p className="text-[#A1A1AA] leading-relaxed">{event.description}</p>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#F5B301]" />
                Event Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {event.highlights.map((highlight, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-[#171728] border border-[#2A2A3D]">
                    <CheckCircle className="w-4 h-4 text-[#22C55E] flex-shrink-0 mt-0.5" />
                    <span className="text-[#A1A1AA] text-sm">{highlight}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Rules */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#EF4444]" />
                Event Rules
              </h2>
              <div className="space-y-2">
                {event.rules.map((rule, i) => (
                  <div key={i} className="flex items-start gap-2 text-[#A1A1AA] text-sm">
                    <ChevronRight className="w-4 h-4 text-[#F5B301] flex-shrink-0 mt-0.5" />
                    {rule}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Ticket Card */}
            <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D] sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Ticket className="w-5 h-5 text-[#F5B301]" />
                <h3 className="text-lg font-bold text-white">Tickets</h3>
              </div>

              <div className="space-y-3 mb-6">
                {event.tickets.map((ticket) => (
                  <div
                    key={ticket.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#11111F] border border-[#2A2A3D]"
                  >
                    <span className="text-white font-medium">{ticket.name}</span>
                    <span className="text-[#F5B301] font-bold">{formatCurrency(ticket.price)}</span>
                  </div>
                ))}
              </div>

              <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-[#F5B301]/10 to-[#7C3AED]/10 border border-[#F5B301]/20">
                <div className="flex justify-between items-center">
                  <span className="text-[#A1A1AA] text-sm">Starting from</span>
                  <span className="text-xl font-bold text-[#F5B301]">{formatCurrency(minPrice)}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsBookingOpen(true)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#F5B301] text-[#080812] font-bold rounded-xl hover:bg-[#FFD700] transition-colors"
              >
                <Ticket className="w-5 h-5" />
                Buy Ticket
              </motion.button>

              <div className="mt-4 text-center">
                <span className="text-[#A1A1AA] text-xs">Organized by {event.organizer}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Events */}
      {related.length > 0 && <RelatedEvents events={related} />}

      {/* Booking Modal */}
      <BookingModal event={event} isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}