"use client";

import { Children } from "react";
import { AnimatePresence, motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.055,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 380, damping: 30 },
  },
  exit: { opacity: 0, y: -4, scale: 0.985, transition: { duration: 0.14 } },
};

export default function MotionGrid({
  as = "div",
  itemAs = "div",
  children,
  className = "",
  itemClassName = "min-w-0",
}) {
  const Grid = motion[as];
  const Item = motion[itemAs];

  return (
    <Grid
      layout
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {Children.toArray(children).map((child, index) => (
          <Item
            key={child.key || index}
            layout
            variants={itemVariants}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className={`motion-grid-item ${typeof itemClassName === "function" ? itemClassName(child, index) : itemClassName}`}
          >
            {child}
          </Item>
        ))}
      </AnimatePresence>
    </Grid>
  );
}
