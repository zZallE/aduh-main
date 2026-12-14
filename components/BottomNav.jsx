"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Compass, Bookmark, Sparkles, User } from "lucide-react";
import { motion } from "framer-motion";

const HIDE = ["/login", "/register", "/chat", "/checkout", "/partner", "/profile/edit", "/admin"];
const LEFT = [
  { href: "/", label: "Beranda", Icon: Compass },
  { href: "/saved", label: "Simpan", Icon: Bookmark },
];
const RIGHT = [
  { href: "/notifications", label: "Notifikasi", Icon: Bell },
  { href: "/profile", label: "Profil", Icon: User },
];
function Item({ href, label, Icon, path }) {
  const on = href === "/" ? path === "/" : path.startsWith(href);
  return (
    <Link href={href} aria-current={on ? "page" : undefined}
      className={`relative mx-0.5 flex h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-md text-[10px] transition-colors ${on ? "font-bold text-navy" : "font-medium text-ink/55"}`}>
      {on && <motion.span layoutId="mobile-nav-active" className="absolute inset-0 rounded-md bg-navy/[0.06]" transition={{ type: "spring", stiffness: 440, damping: 34 }} />}
      <Icon className="relative z-10" size={19} strokeWidth={on ? 2.2 : 1.65} />
      <span className="relative z-10">{label}</span>
    </Link>
  );
}

export default function BottomNav() {
  const path = usePathname();
  if (HIDE.some((item) => path.startsWith(item))) return null;

  return (
    <nav aria-label="Navigasi utama" className="bottom-nav-glass fixed inset-x-3 bottom-3 z-40 mx-auto max-w-[calc(28rem-1.5rem)] rounded-lg pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="flex h-[64px] items-center px-2">
        {LEFT.map((item) => <Item key={item.href} {...item} path={path} />)}
        <Link href="/chat" aria-label="Cari wisata" aria-current={path.startsWith("/chat") ? "page" : undefined} className={`relative mx-0.5 flex h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-md text-[10px] font-bold ${path.startsWith("/chat") ? "text-navy" : "text-ink/55"}`}>
          {path.startsWith("/chat") && <motion.span layoutId="mobile-nav-active" className="absolute inset-0 rounded-md bg-navy/[0.06]" transition={{ type: "spring", stiffness: 440, damping: 34 }} />}
          <span className={`relative z-10 grid h-9 w-9 place-items-center rounded-sm ${path.startsWith("/chat") ? "bg-navy text-white" : "bg-navy/[0.06] text-navy"}`}>
            <Sparkles size={19} className={path.startsWith("/chat") ? "text-gold" : "text-navy"} />
          </span>
          <span className="relative z-10">Panduan</span>
        </Link>
        {RIGHT.map((item) => <Item key={item.href} {...item} path={path} />)}
      </div>
    </nav>
  );
}
