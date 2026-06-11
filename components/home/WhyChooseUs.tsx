"use client";

import { motion } from "framer-motion";
import { Zap, UserX, CreditCard, Smartphone, MonitorSmartphone, Gem, Shield, Headphones } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  { icon: Zap, title: "Fast Booking", description: "Book your tickets in under a minute with our streamlined process." },
  { icon: UserX, title: "No Account Required", description: "Skip the signup. Book directly without creating an account." },
  { icon: CreditCard, title: "No Complicated Checkout", description: "Simple WhatsApp or Email booking. No complex payment forms." },
  { icon: Smartphone, title: "Book via WhatsApp", description: "Send your booking request directly through WhatsApp." },
  { icon: MonitorSmartphone, title: "Book via Email", description: "Prefer email? We support email-based bookings too." },
  { icon: Gem, title: "Premium Design", description: "Beautiful, smooth, and mobile-friendly experience." },
  { icon: Shield, title: "Direct Confirmation", description: "Get confirmed by our team directly after booking." },
  { icon: Headphones, title: "24/7 Support", description: "Our team is always ready to assist with your bookings." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#11111F]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Tick4All"
          subtitle="The Best Experience"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-5 rounded-2xl bg-[#171728] border border-[#2A2A3D] hover:border-[#7C3AED]/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#F5B301]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
