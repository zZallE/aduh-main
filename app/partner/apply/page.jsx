"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, House, MapPin, Store, UserRound } from "lucide-react";
import { login } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";

const DEMO_CATEGORIES = [
  {
    id: "penginapan",
    label: "Penginapan",
    businessName: "Homestay Pak Rahmat",
    area: "Desa Sembalun · Lombok Timur",
    Icon: House,
  },
  {
    id: "guide",
    label: "Guide",
    businessName: "Guide Made - Trek Sawah",
    area: "Desa Penglipuran · Bangli",
    Icon: UserRound,
  },
  {
    id: "umkm",
    label: "UMKM",
    businessName: "Tenun Ibu Wayan",
    area: "Desa Penglipuran · Bangli",
    Icon: Store,
  },
];

export default function PartnerApply() {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const selected = DEMO_CATEGORIES.find((item) => item.id === category);

  const enterDemo = () => {
    if (!selected) return;

    const savedProfile = JSON.parse(localStorage.getItem("desa:profile") || "{}");
    const profile = {
      ...savedProfile,
      name: savedProfile.name || "Mitra Demo",
      username: savedProfile.username || `demo_${selected.id}`,
      role: "mitra",
      businessName: selected.businessName,
      businessType: selected.label,
      address: selected.area,
    };

    localStorage.setItem("desa:profile", JSON.stringify(profile));
    login(profile.username, "mitra");
    router.push("/partner");
  };

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-10 pt-5 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-10">
      <header className="liquid-glass flex h-14 items-center gap-3 rounded-md px-4">
        <Link href="/profile" aria-label="Kembali ke profil" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Mode demo · Mitra</p>
          <h1 className="font-serif text-lg text-navy">Pilih jenis layanan</h1>
        </div>
      </header>

      <section className="mt-5">
        <p className="rounded-sm border border-[#B87333]/20 bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
          Tidak perlu mengisi data usaha, nomor telepon, atau KTP. Profil contoh hanya disimpan di browser ini.
        </p>

        <h2 className="mt-5 font-serif text-xl text-navy">Jenis Mitra</h2>
        <p className="mt-1 text-xs leading-5 text-ink/55">
          Pilih jenis layanan untuk membuka dashboard dengan contoh yang sesuai.
        </p>

        <MotionGrid className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3" itemClassName="h-full min-w-0">
          {DEMO_CATEGORIES.map(({ id, label, businessName, area, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setCategory(id)}
              aria-pressed={category === id}
              className={`relative flex min-h-28 w-full flex-col items-start justify-between gap-3 overflow-hidden rounded-md border p-4 text-left transition-colors ${
                category === id
                  ? "border-navy bg-navy text-white"
                  : "glass-card text-navy hover:border-navy/25"
              }`}
            >
              {category === id && (
                <motion.span
                  layoutId="partner-demo-category"
                  className="absolute inset-0 rounded-md bg-navy"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10 grid h-9 w-9 place-items-center rounded-sm bg-sky/55 text-navy">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="relative z-10">
                <span className={`block text-sm font-bold ${category === id ? "text-white" : "text-navy"}`}>
                  {label}
                </span>
                <span className={`mt-1 block text-[10px] leading-4 ${category === id ? "text-white/75" : "text-ink/55"}`}>
                  {businessName}
                </span>
                <span className={`mt-1 flex items-center gap-1 text-[9px] ${category === id ? "text-white/65" : "text-ink/45"}`}>
                  <MapPin size={11} aria-hidden="true" />
                  {area}
                </span>
              </span>
            </button>
          ))}
        </MotionGrid>

        <button
          type="button"
          onClick={enterDemo}
          disabled={!selected}
          className="ios-control mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-navy px-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-45"
        >
          Masuk ke Dashboard Demo
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </section>
    </main>
  );
}
