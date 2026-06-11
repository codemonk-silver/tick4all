"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Mail, Ticket, Minus, Plus, User, Phone, FileText } from "lucide-react";
import { Event, BookingDetails } from "@/types";
import { formatCurrency } from "@/utils/formatCurrency";
import { generateWhatsAppLink, generateEmailLink } from "@/utils/booking";

interface BookingModalProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ event, isOpen, onClose }: BookingModalProps) {
  const [selectedTicket, setSelectedTicket] = useState(event.tickets[0]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalPrice = selectedTicket.price * quantity;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Please enter your full name.";
    if (!phone.trim()) newErrors.phone = "Please enter your phone number.";
    if (quantity < 1) newErrors.quantity = "Please select at least one ticket.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getBookingDetails = (): BookingDetails => ({
    eventTitle: event.title,
    category: event.category,
    date: event.date,
    time: event.time,
    venue: event.venue,
    location: event.location,
    ticketType: selectedTicket.name,
    ticketPrice: selectedTicket.price,
    quantity,
    totalPrice,
    name,
    phone,
    note,
  });

  const handleWhatsApp = () => {
    if (!validate()) return;
    window.open(generateWhatsAppLink(getBookingDetails()), "_blank");
  };

  const handleEmail = () => {
    if (!validate()) return;
    window.open(generateEmailLink(getBookingDetails()), "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto glass-strong rounded-2xl p-6 md:p-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#2A2A3D] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Ticket className="w-5 h-5 text-[#F5B301]" />
                <span className="text-[#F5B301] text-sm font-medium uppercase tracking-wider">Book Ticket</span>
              </div>
              <h3 className="text-xl font-bold text-white">{event.title}</h3>
              <p className="text-[#A1A1AA] text-sm mt-1">{event.venue} &bull; {event.location}</p>
            </div>

            {/* Ticket Type */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">Ticket Type</label>
              <div className="grid grid-cols-2 gap-2">
                {event.tickets.map((ticket) => (
                  <button
                    key={ticket.name}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedTicket.name === ticket.name
                        ? "border-[#F5B301] bg-[#F5B301]/10 text-white"
                        : "border-[#2A2A3D] bg-[#171728] text-[#A1A1AA] hover:border-[#2A2A3D]/80"
                    }`}
                  >
                    <div className="text-sm font-semibold">{ticket.name}</div>
                    <div className="text-[#F5B301] font-bold">{formatCurrency(ticket.price)}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">Quantity</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl bg-[#171728] border border-[#2A2A3D] flex items-center justify-center text-white hover:border-[#F5B301] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-bold text-white w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-[#171728] border border-[#2A2A3D] flex items-center justify-center text-white hover:border-[#F5B301] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {errors.quantity && <p className="text-[#EF4444] text-xs mt-1">{errors.quantity}</p>}
            </div>

            {/* Name */}
            <div className="mb-4">
              <label className="flex items-center gap-2 text-sm font-medium text-white mb-2">
                <User className="w-4 h-4 text-[#F5B301]" /> Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white placeholder-[#A1A1AA]/50 focus:border-[#F5B301] focus:outline-none transition-colors"
              />
              {errors.name && <p className="text-[#EF4444] text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="flex items-center gap-2 text-sm font-medium text-white mb-2">
                <Phone className="w-4 h-4 text-[#F5B301]" /> Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 234 567 8900"
                className="w-full px-4 py-3 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white placeholder-[#A1A1AA]/50 focus:border-[#F5B301] focus:outline-none transition-colors"
              />
              {errors.phone && <p className="text-[#EF4444] text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Note */}
            <div className="mb-5">
              <label className="flex items-center gap-2 text-sm font-medium text-white mb-2">
                <FileText className="w-4 h-4 text-[#F5B301]" /> Note (Optional)
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any special requests..."
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-[#171728] border border-[#2A2A3D] text-white placeholder-[#A1A1AA]/50 focus:border-[#F5B301] focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Total Price */}
            <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-[#F5B301]/10 to-[#7C3AED]/10 border border-[#F5B301]/20">
              <div className="flex justify-between items-center">
                <span className="text-[#A1A1AA] text-sm">Total Price</span>
                <span className="text-2xl font-bold text-[#F5B301]">{formatCurrency(totalPrice)}</span>
              </div>
              <div className="text-[#A1A1AA] text-xs mt-1">
                {selectedTicket.name} x {quantity} = {formatCurrency(totalPrice)}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-[#22C55E] text-white font-semibold rounded-xl hover:bg-[#16A34A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEmail}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-[#7C3AED] text-white font-semibold rounded-xl hover:bg-[#6D28D9] transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
