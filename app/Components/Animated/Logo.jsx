"use client";

import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.div
      whileHover={{ scale: 1.12, rotate: -6 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center cursor-pointer select-none shadow-lg shadow-blue-600/25"
      aria-label="Logo"
    >
      <span className="font-heading text-white text-2xl font-bold leading-none">
        s
      </span>
    </motion.div>
  );
}
