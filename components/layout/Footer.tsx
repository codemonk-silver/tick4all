"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Ticket, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";

const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
  ],
  legal: [
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/privacy", label: "Privacy Policy" },
  ],
  events: [
    { href: "/events", label: "All Events" },
    { href: "/categories", label: "Categories" },
  ],
};

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="bg-[#11111F] border-t border-[#2A2A3D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#F5B301] to-[#7C3AED] rounded-xl flex items-center justify-center">
                <Ticket className="w-5 h-5 text-[#080812]" />
              </div>
              <span className="text-xl font-bold text-white">Tick4All</span>
            </Link>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 max-w-sm">
              Your premium destination for booking event tickets. Discover movies, concerts, football, comedy shows, and more. Book instantly via WhatsApp or Email.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-[#171728] border border-[#2A2A3D] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5B301] hover:border-[#F5B301]/30 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links], sectionIndex) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-white font-semibold mb-4 capitalize">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#A1A1AA] text-sm hover:text-[#F5B301] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#A1A1AA] text-sm">
                <Mail className="w-4 h-4 text-[#F5B301]" />
                support@tick4all.com
              </li>
             {/* <li className="flex items-center gap-2 text-[#A1A1AA] text-sm">
                <Phone className="w-4 h-4 text-[#F5B301]" />
                +1 (234) 567-8900
              </li>
              <li className="flex items-center gap-2 text-[#A1A1AA] text-sm">
                <MapPin className="w-4 h-4 text-[#F5B301]" />
                New York, USA
              </li>*/}
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-[#2A2A3D] text-center"
        >
          <p className="text-[#A1A1AA] text-sm">
            &copy; {new Date().getFullYear()} Tick4All. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
