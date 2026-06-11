"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const faqs = [
  {
    question: "How do I book a ticket?",
    answer: "Simply browse our events, select the event you want to attend, choose your ticket type and quantity, enter your details, and click either 'Book via WhatsApp' or 'Book via Email'. Your booking details will be pre-filled and sent to our team.",
  },
  {
    question: "Do I need to create an account?",
    answer: "No! Tick4All does not require any account creation or login. You can book tickets directly without signing up.",
  },
  {
    question: "Can I pay online?",
    answer: "Tick4All does not process payment directly on the website. After you send your booking request through WhatsApp or Email, our team will confirm ticket availability and provide the next steps for payment.",
  },
  {
    question: "Why does booking go to WhatsApp or Email?",
    answer: "We use WhatsApp and Email to provide a personal touch and ensure accurate booking details. This also allows us to confirm availability in real-time and answer any questions you may have.",
  },
  {
    question: "Are prices in USD?",
    answer: "Yes, all prices on Tick4All are displayed in United States Dollars (USD) only.",
  },
  {
    question: "How will I receive my ticket confirmation?",
    answer: "After sending your booking request, our team will confirm availability and send you a confirmation via the same channel (WhatsApp or Email) you used to book.",
  },
  {
    question: "Can I book more than one ticket?",
    answer: "Absolutely! You can select any quantity of tickets during the booking process. The total price will be calculated automatically.",
  },
  {
    question: "Can I cancel my booking?",
    answer: "Cancellation policies vary by event. Please contact us via WhatsApp or Email to inquire about cancellation options for your specific booking.",
  },
  {
    question: "Can event prices change?",
    answer: "Event prices are set by the organizers and may change. We recommend booking early to secure the best prices.",
  },
  {
    question: "How do I contact Tick4All?",
    answer: "You can reach us via WhatsApp, Email, or through our Contact page. Our team is always ready to assist you.",
  },
];

function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-[#2A2A3D] last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-white font-semibold group-hover:text-[#F5B301] transition-colors pr-4">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-[#F5B301]" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="text-[#A1A1AA] pb-5 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Frequently Asked Questions" subtitle="Got Questions?" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 bg-[#171728] rounded-2xl border border-[#2A2A3D] p-6 md:p-8"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
