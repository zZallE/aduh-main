"use client";

import { LayoutGroup, MotionConfig } from "framer-motion";

export default function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="desa-jelajah-motion">{children}</LayoutGroup>
    </MotionConfig>
  );
}
