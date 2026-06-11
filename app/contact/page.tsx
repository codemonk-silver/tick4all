"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactPage() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello Tick4All, I would like to inquire about your events and booking process.");
    window.open(`https://wa.me/14642825051?text=${message}`, "_blank");
  };

  const handleEmail = () => {
    const subject = encodeURIComponent("General Inquiry - Tick4All");
    const body = encodeURIComponent("Hello Tick4All,\n\nI would like to inquire about your events and booking process.\n\nThank you.");
    window.open(`mailto:support@tick4all.com?subject=${subject}&body=${body}`, "_blank");
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Contact Us" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* WhatsApp Card */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWhatsApp}
            className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#22C55E]/40 transition-all text-left group"
          >
            <div className="w-14 h-14 rounded-xl bg-[#22C55E]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-7 h-7 text-[#22C55E]" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">WhatsApp</h3>
            <p className="text-[#A1A1AA] text-sm mb-4">Chat with us directly on WhatsApp for quick responses.</p>
            <div className="flex items-center gap-2 text-[#22C55E] text-sm font-medium">
              <Send className="w-4 h-4" />
              Open WhatsApp
            </div>
          </motion.button>

          {/* Email Card */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleEmail}
            className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#7C3AED]/40 transition-all text-left group"
          >
            <div className="w-14 h-14 rounded-xl bg-[#7C3AED]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-[#7C3AED]" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Email</h3>
            <p className="text-[#A1A1AA] text-sm mb-4">Send us an email for detailed inquiries and support.</p>
            <div className="flex items-center gap-2 text-[#7C3AED] text-sm font-medium">
              <Send className="w-4 h-4" />
              Send Email
            </div>
          </motion.button>

          {/* 
          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="w-14 h-14 rounded-xl bg-[#F5B301]/20 flex items-center justify-center mb-4">
              <Phone className="w-7 h-7 text-[#F5B301]" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Phone</h3>
            <p className="text-[#A1A1AA] text-sm">+1 (234) 567-8900</p>
          </div>
            */}
          {/* 
          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="w-14 h-14 rounded-xl bg-[#F5B301]/20 flex items-center justify-center mb-4">
              <MapPin className="w-7 h-7 text-[#F5B301]" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Location</h3>
            <p className="text-[#A1A1AA] text-sm">New York, USA</p>
          </div>
          */}
        </motion.div>
        

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <h3 className="text-white font-bold text-lg mb-4">Follow Us</h3>
          <div className="flex justify-center gap-4">
            {[FaFacebookF].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-12 h-12 rounded-xl bg-[#171728] border border-[#2A2A3D] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5B301] hover:border-[#F5B301]/30 transition-colors"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
