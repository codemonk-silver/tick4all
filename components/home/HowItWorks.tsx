"use client";

import { motion } from "framer-motion";
import { Search, Ticket, Users, DollarSign, MessageCircle, Mail, CheckCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: Search,
    title: "Discover an Event",
    description: "Browse through our curated collection of premium events across multiple categories.",
  },
  {
    icon: Ticket,
    title: "Choose Your Ticket",
    description: "Select your preferred ticket type from Regular, VIP, VVIP, and group packages.",
  },
  {
    icon: Users,
    title: "Select Quantity",
    description: "Choose how many tickets you need for yourself, friends, or family.",
  },
  {
    icon: DollarSign,
    title: "See Total Price",
    description: "Get instant USD price calculation based on your ticket selection and quantity.",
  },
  {
    icon: MessageCircle,
    title: "Book via WhatsApp",
    description: "Send your complete booking details directly to us through WhatsApp.",
  },
  {
    icon: Mail,
    title: "Or Book via Email",
    description: "Prefer email? Send your booking request with all details via email instead.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How It Works"
          subtitle="Simple & Fast"
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#F5B301]/30 transition-all duration-300"
            >
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-[#F5B301] to-[#7C3AED] flex items-center justify-center text-[#080812] font-bold text-sm">
                {index + 1}
              </div>
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#F5B301]/20 to-[#7C3AED]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <step.icon className="w-7 h-7 text-[#F5B301]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
