"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Ticket, X } from "lucide-react";

interface MobileMenuProps {
  links: { href: string; label: string }[];
  onClose: () => void;
}

export default function MobileMenu({ links, onClose }: MobileMenuProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-40 md:hidden"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <motion.nav
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 bottom-0 w-[280px] bg-[#11111F] border-l border-[#2A2A3D] p-6 pt-20"
      >
        <div className="flex flex-col gap-2">
          {links.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={link.href}
                onClick={onClose}
                className="block py-3 px-4 text-lg font-medium text-[#A1A1AA] hover:text-white hover:bg-white/5 rounded-xl transition-all"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: links.length * 0.1 }}
            className="mt-4"
          >
            <Link
              href="/events"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#F5B301] text-[#080812] font-semibold rounded-xl"
            >
              <Ticket className="w-4 h-4" />
              Book Ticket
            </Link>
          </motion.div>
        </div>
      </motion.nav>
    </motion.div>
  );
}
