"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Sparkles } from "lucide-react";

const MODES = [
  { href: "/", label: "Mode Wisatawan" },
  { href: "/partner", label: "Mode Mitra UMKM" },
  { href: "/admin", label: "Mode Pengurus Desa" },
];
const HIDE = ["/login", "/register"];

export default function Navbar() {
  const pathname = usePathname();

  if (HIDE.some((route) => pathname.startsWith(route))) return null;

  return (
    <header className="mx-auto w-full max-w-[1440px] px-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] sm:px-5 lg:px-8">
      <nav
        aria-label="Navigasi mode Samasta AI"
        className="liquid-glass flex min-h-16 flex-wrap items-center justify-between gap-3 rounded-lg px-3 py-2.5 sm:px-5"
      >
        <Link href="/" className="flex items-center gap-2.5 text-forest">
          <span className="grid h-10 w-10 place-items-center rounded-sm bg-forest text-gold">
            <Compass size={20} aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-semibold leading-tight sm:text-xl">
            Samasta AI
          </span>
          <span className="rounded-full border border-terracotta/20 bg-terracotta/10 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-terracotta">
            Demo
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/chat"
            aria-current={pathname.startsWith("/chat") ? "page" : undefined}
            className="hidden min-h-10 items-center gap-2 rounded-sm bg-forest px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-forest/90 lg:inline-flex"
          >
            <Sparkles size={15} className="text-gold" aria-hidden="true" />
            Rencanakan dengan AI
          </Link>
          <div className="flex items-center gap-1 rounded-md bg-white/65 p-1">
            {MODES.map(({ href, label }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-sm border px-2.5 py-2 text-[10px] font-bold transition-all duration-300 ease-out sm:px-4 sm:text-xs ${
                    active
                      ? "border-terracotta/20 bg-terracotta/10 text-terracotta shadow-sm"
                      : "border-transparent text-forest/75 hover:border-stone-200 hover:bg-white hover:text-forest"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
