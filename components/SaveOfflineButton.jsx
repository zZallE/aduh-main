"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import SuccessToast from "@/components/SuccessToast";
import { Check, CloudDownload } from "lucide-react";
import { createLoginUrl, getSavedPlaces, isLoggedIn, toggleSavedPlace } from "@/lib/data";

export default function SaveOfflineButton({ place }) {
  const pathname = usePathname();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState(false);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    setSaved(getSavedPlaces().some((item) => item.id === place.id));
  }, [place.id]);

  const toggle = () => {
    if (!isLoggedIn()) {
      router.push(createLoginUrl(pathname));
      return;
    }
    const result = toggleSavedPlace(place);
    setSaved(result.saved);
    setBurst(true);
    setToast(true);
    window.setTimeout(() => setToast(false), 1800);
    window.setTimeout(() => setBurst(false), 500);
  };

  return (
    <div className="relative">
    {burst && (
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[80]" aria-hidden>
        {[0, 1, 2, 3, 4].map((item) => (
          <span
            key={item}
            className="absolute h-1.5 w-1.5 rounded-full bg-gold"
            style={{
              transform: `rotate(${item * 72}deg) translateY(-18px)`,
              animation: "checkDraw 300ms ease-out both",
            }}
          />
        ))}
      </div>
    )}
    <SuccessToast
      visible={toast}
      message={saved ? "Dihapus dari offline" : "Tersimpan untuk offline"}
    />
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.96, y: 1 }}
      transition={{ duration: 0.12 }}
      className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold transition ${
        saved
          ? "border border-powder bg-powder text-navy"
          : "bg-navy text-white"
      }`}
    >
      {saved ? <Check size={18} className="text-gold" /> : <CloudDownload size={18} />}
      {saved ? "Tersimpan Offline" : "Simpan Offline"}
    </motion.button>
    </div>
  );
}
