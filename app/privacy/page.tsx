"use client";

import { motion } from "framer-motion";
import { Lock, Eye, Database, UserCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Privacy Policy" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 space-y-8"
        >
          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-[#F5B301]" />
              <h3 className="text-white font-bold text-lg">No Data Storage</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Tick4All does not store user data in a backend database. Booking details are only passed into WhatsApp or Email. We do not collect, store, or process any personal information on our servers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-[#22C55E]" />
              <h3 className="text-white font-bold text-lg">No Sensitive Information</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Users should not enter sensitive payment information into the booking form. No payment card information is collected. No passwords are collected. No account registration is required.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-[#7C3AED]" />
              <h3 className="text-white font-bold text-lg">Contact Details Usage</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Contact details provided during booking are used only for ticket booking communication. We do not share, sell, or distribute your information to third parties.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <UserCheck className="w-6 h-6 text-[#F5B301]" />
              <h3 className="text-white font-bold text-lg">Your Control</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Since we do not store any data, there is no need for data deletion requests. All booking communication happens directly between you and Tick4All through WhatsApp or Email.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
