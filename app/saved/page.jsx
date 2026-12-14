"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import { getSavedPlaces, getVillage } from "@/lib/data";
import CountUp from "@/components/CountUp";
import MotionGrid from "@/components/MotionGrid";

export default function Saved() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSaved(getSavedPlaces());
    const timer = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="soft-mesh mx-auto min-h-dvh w-full max-w-md px-5 pb-28 pt-6 lg:max-w-6xl lg:px-8 lg:pb-16 lg:pt-10">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-powder text-navy"><Bookmark size={21} /></span>
        <div>
          <p className="text-xs text-ink/55">Kumpulan perjalanan</p>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-3xl font-bold text-navy">Simpan</h1>
            {!loading && <span className="rounded-full bg-powder/60 px-2.5 py-1 text-[10px] font-bold text-navy"><CountUp value={saved.length} /></span>}
          </div>
        </div>
      </div>

      {loading ? (
        <section className="mt-6 space-y-4" aria-label="Memuat tempat tersimpan">
          {[0, 1].map((item) => (
            <div key={item} className="glass-card animate-pulse rounded-md p-3">
              <div className="flex gap-3">
                <div className="h-24 w-24 rounded-sm bg-powder" />
                <div className="flex-1 space-y-3 py-2">
                  <div className="h-2 w-16 bg-powder" />
                  <div className="h-4 w-36 bg-powder" />
                  <div className="h-3 w-24 bg-powder" />
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : !saved.length ? (
        <div className="glass-card mt-8 rounded-md p-6">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center border border-powder text-navy"><Bookmark size={23} /></div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold">Belum ada jejak</p>
              <h2 className="mt-1 font-serif text-xl text-navy">Simpan tempat untuk nanti</h2>
              <p className="mt-2 text-xs leading-5 text-ink/55">Simpan tempat demo yang ingin kamu lihat lagi. Kontak dan alamat rinci belum tersedia.</p>
            </div>
          </div>
          <Link href="/" className="mt-5 block border-t border-navy/10 pt-4 text-xs font-bold text-navy">Mulai jelajah</Link>
        </div>
      ) : (
        <MotionGrid className="nested-scroll-y mt-6 grid gap-4 lg:grid-cols-2 lg:gap-5" itemClassName="h-full min-w-0">
          {saved.map((place) => (
            <article key={place.id} className="glass-card h-full rounded-md p-3 lg:p-4">
              <Link href={`/place/${place.id}`} className="flex gap-3">
                <motion.img layoutId={`place-image-${place.id}`} src={place.image || place.img} alt={place.name} className="h-24 w-24 rounded-sm object-cover lg:h-32 lg:w-32" transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }} />
                <div className="py-1">
                  <p className="text-[10px] font-bold text-gold">{place.category || place.cat}</p>
                  <h2 className="mt-1 font-bold text-navy">{place.name}</h2>
                  <p className="mt-1 text-[10px] text-ink/50">{getVillage(place.villageId)?.name || place.area}</p>
                  <p className="mt-2 text-sm font-bold text-navy">{place.price}</p>
                </div>
              </Link>
              <div className="mt-3 rounded-md bg-powder/35 p-3 text-xs leading-5 text-ink/60">
                Kontak dan alamat rinci belum tersedia di katalog demo.
              </div>
            </article>
          ))}
        </MotionGrid>
      )}
    </main>
  );
}
