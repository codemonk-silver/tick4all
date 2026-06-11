"use client";

import { motion } from "framer-motion";
import { FileText, AlertTriangle, CheckCircle, Shield } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function TermsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Terms & Conditions" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 space-y-8"
        >
          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-[#F5B301]" />
              <h3 className="text-white font-bold text-lg">Platform Overview</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Tick4All is a frontend event booking website. All prices are displayed in USD. Booking requests are sent through WhatsApp or Email. Ticket availability must be confirmed by Tick4All.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-[#EF4444]" />
              <h3 className="text-white font-bold text-lg">Payment Policy</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Tick4All does not process direct website payments. After you send your booking request through WhatsApp or Email, our team will confirm ticket availability and provide the next steps for payment.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-[#22C55E]" />
              <h3 className="text-white font-bold text-lg">Booking Confirmation</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              All bookings are subject to availability confirmation. Users should confirm event information before making payment. Event details may change, and Tick4All will communicate any changes promptly.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#171728] border border-[#2A2A3D]">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-[#7C3AED]" />
              <h3 className="text-white font-bold text-lg">User Responsibility</h3>
            </div>
            <p className="text-[#A1A1AA] leading-relaxed">
              Users are responsible for entering correct contact details. Tick4All is not liable for failed communications due to incorrect phone numbers or email addresses provided by users.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
