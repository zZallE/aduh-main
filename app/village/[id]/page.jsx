"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, BadgeCheck, MapPin } from "lucide-react";
import { VILLAGES, FEED } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";

export default function Village() {
  const { id } = useParams();
  const village = VILLAGES.find((item) => item.id === id);
  const places = FEED.filter((place) => place.villageId === id);

  if (!village) {
    return (
      <p className="p-6 text-sm">
        Desa tidak ditemukan. <Link href="/" className="font-bold text-navy">Kembali</Link>
      </p>
    );
  }

  return (
    <main className="soft-mesh mx-auto min-h-dvh w-full max-w-[1440px] pb-32 lg:pb-16">
      <div className="relative">
        <motion.img layoutId={`village-image-${village.id}`} src={village.img} alt={village.name} className="h-72 w-full object-cover lg:h-[420px]" transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }} />
        <Link href="/" aria-label="Kembali" className="liquid-glass absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
      </div>
      <div className="glass-card relative z-10 -mt-5 rounded-t-xl rounded-b-none px-5 pt-6 lg:mx-8 lg:rounded-b-xl lg:px-10 lg:pb-10 lg:pt-8">
        <span className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-1 text-xs font-semibold text-navy ring-1 ring-powder">
          <BadgeCheck size={14} className="text-gold" /> Desa Pilihan
        </span>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-navy lg:text-4xl">{village.name}</h1>
        <p className="mt-1 flex items-center gap-1 text-sm text-ink/70">
          <MapPin size={14} /> {village.area}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-ink/80">
          Lihat layanan contoh yang tersedia di katalog desa ini. Detail lokasi, kontak Mitra, dan transaksi nyata belum terhubung di prototipe.
        </p>

        <h2 className="mt-7 font-serif text-lg font-semibold text-navy lg:text-2xl">Menginap, guide & kuliner</h2>
        {places.length ? (
          <MotionGrid className="mt-3 grid gap-3 lg:grid-cols-2 lg:gap-4" itemClassName="h-full min-w-0">
            {places.map((place) => (
              <Link key={place.id} href={`/place/${place.id}`} className="glass-card flex h-full gap-3 rounded-md p-3 active:scale-[0.99] lg:p-4">
                <motion.img layoutId={`place-image-${place.id}`} src={place.img} alt={place.name} className="h-20 w-20 shrink-0 rounded-sm object-cover lg:h-24 lg:w-24" transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }} />
                <div className="min-w-0">
                  <p className="text-[11px] text-ink/60">{place.cat}</p>
                  <h3 className="truncate font-semibold text-navy">{place.name}</h3>
                  <p className="text-sm">{place.price}</p>
                </div>
              </Link>
            ))}
          </MotionGrid>
        ) : (
          <p className="glass-card mt-3 rounded-md p-4 text-xs leading-5 text-ink/55">
            Belum ada layanan di katalog demo untuk desa ini. Paket tanpa layanan terdaftar tidak ditampilkan sebagai rekomendasi.
          </p>
        )}
      </div>
    </main>
  );
}
