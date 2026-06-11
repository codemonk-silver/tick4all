"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Ticket, ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#171728] to-[#11111F] border border-[#2A2A3D] p-8 md:p-16 text-center"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#F5B301]/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#7C3AED]/10 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5B301]/10 border border-[#F5B301]/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#F5B301]" />
              <span className="text-[#F5B301] text-sm font-medium">Ready to Book?</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Get Your Tickets{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B301] to-[#7C3AED]">
                Today
              </span>
            </h2>
            <p className="text-[#A1A1AA] text-lg max-w-xl mx-auto mb-8">
              Join thousands of event lovers who book their tickets through Tick4All. Simple, fast, and reliable.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/events"
                className="flex items-center gap-2 px-8 py-4 bg-[#F5B301] text-[#080812] font-bold rounded-xl hover:bg-[#FFD700] transition-all hover:shadow-[0_0_40px_rgba(245,179,1,0.4)]"
              >
                <Ticket className="w-5 h-5" />
                Browse Events
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-2 px-8 py-4 border-2 border-[#2A2A3D] text-white font-semibold rounded-xl hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
