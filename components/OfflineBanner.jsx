"use client";

import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

export default function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed left-3 right-3 top-3 z-[60] flex items-center gap-2 rounded-xl bg-powder px-3 py-2 text-xs font-bold text-navy shadow-soft">
      <WifiOff size={16} />
      Mode Offline Aktif - Menampilkan data rute dan kontak guide tersimpan
    </div>
  );
}
