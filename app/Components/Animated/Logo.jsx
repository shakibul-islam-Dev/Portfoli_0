"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Logo() {
  return (
    <motion.div
      whileHover={{ scale: 1.12, rotate: -6 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-blue-600/60 shadow-lg shadow-blue-600/25 cursor-pointer select-none"
      aria-label="Shakibul Islam"
    >
      <Image
        src="/profilepic.png"
        alt="Shakibul Islam"
        fill
        sizes="40px"
        className="object-cover"
      />
    </motion.div>
  );
}
