"use client";

import { Check } from "lucide-react";

export default function SuccessToast({ message, visible }) {
  if (!visible) return null;

  return (
    <div
      role="status"
      className="spring-enter fixed left-1/2 top-4 z-[70] flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full border border-navy/10 bg-ivory px-4 text-xs font-bold text-navy shadow-[0_12px_36px_rgba(24,59,82,.16)]"
    >
      <span className="grid h-7 w-7 place-items-center rounded-full bg-navy">
        <Check size={14} className="check-draw text-gold" />
      </span>
      {message}
    </div>
  );
}
