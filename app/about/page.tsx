"use client";

import { motion } from "framer-motion";
import { Ticket, MessageCircle, Mail, Globe, Users, Star, Shield } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const stats = [
  { icon: Globe, value: "30+", label: "Events" },
  { icon: Users, value: "20+", label: "Categories" },
  { icon: Star, value: "15+", label: "Cities" },
  { icon: Shield, value: "100%", label: "Secure" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Tick4All" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 space-y-6 text-[#A1A1AA] leading-relaxed"
        >
          <p className="text-lg">
            Tick4All is a premium event ticket booking platform designed to make discovering and booking events simple, fast, and enjoyable. We bring together the best events across movies, music concerts, football, comedy shows, tech conferences, festivals, and more.
          </p>

          <p>
            Our mission is to eliminate the complexity of event ticketing. No accounts, no complicated checkouts, no payment gateways. Just browse, select, and book directly through WhatsApp or Email. We believe booking tickets should be as exciting as attending the event itself.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4 rounded-2xl bg-[#171728] border border-[#2A2A3D]"
              >
                <stat.icon className="w-6 h-6 text-[#F5B301] mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-[#A1A1AA]">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-white mt-8 mb-4">How We Work</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#171728] border border-[#2A2A3D]">
              <div className="w-10 h-10 rounded-lg bg-[#F5B301]/20 flex items-center justify-center flex-shrink-0">
                <Ticket className="w-5 h-5 text-[#F5B301]" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Browse Events</h4>
                <p className="text-sm">Explore our curated collection of premium events across multiple categories and locations.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#171728] border border-[#2A2A3D]">
              <div className="w-10 h-10 rounded-lg bg-[#22C55E]/20 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-5 h-5 text-[#22C55E]" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Book via WhatsApp</h4>
                <p className="text-sm">Send your booking request through WhatsApp with all event details pre-filled.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#171728] border border-[#2A2A3D]">
              <div className="w-10 h-10 rounded-lg bg-[#7C3AED]/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Or Book via Email</h4>
                <p className="text-sm">Prefer email? Send your booking request with a pre-filled email template.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
