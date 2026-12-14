"use client";

import { motion } from "framer-motion";

export default function Template({ children }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10, scale: 0.992 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
    >
      {children}
    </motion.div>
  );
}
