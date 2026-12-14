"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin } from "lucide-react";
import { createLoginUrl, getPlace, getVillage, isLoggedIn } from "@/lib/data";
import SaveOfflineButton from "@/components/SaveOfflineButton";
import OfflineBanner from "@/components/OfflineBanner";
import MotionGrid from "@/components/MotionGrid";

export default function PlaceDetail() {
  const router = useRouter();
  const place = getPlace(useParams().id);
  const [imageLoaded, setImageLoaded] = useState(false);
  const requireLogin = (event) => {
    if (!isLoggedIn()) {
      event.preventDefault();
      router.push(createLoginUrl(`/checkout/${place.id}`));
    }
  };

  if (!place) {
    return (
      <p className="p-6 text-sm">
        Tempat tidak ditemukan.{" "}
        <Link href="/" className="font-bold text-navy">Kembali</Link>
      </p>
    );
  }

  const village = getVillage(place.villageId);

  return (
    <main className="soft-mesh mx-auto min-h-dvh w-full max-w-[1440px] pb-28 lg:pb-16">
      <OfflineBanner />
      <div className="relative">
        {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-powder" />}
        <motion.img
          layoutId={`place-image-${place.id}`}
          src={place.img}
          alt={place.name}
          onLoad={() => setImageLoaded(true)}
          className={`mask-reveal h-64 w-full object-cover transition-opacity duration-300 lg:h-[420px] ${imageLoaded ? "opacity-100" : "opacity-0"}`}
          transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }}
        />
        <Link href="/" aria-label="Kembali" className="liquid-glass absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
      </div>
      <div className="glass-card relative z-10 -mt-5 rounded-t-xl rounded-b-none px-5 pt-6 lg:mx-8 lg:rounded-b-xl lg:px-10 lg:pb-10 lg:pt-8">
        <p className="flex items-center gap-1.5 text-xs text-ink/60">
          {place.cat}
          <span className="rounded-full bg-ivory px-2 py-0.5 text-[9px] font-bold text-navy ring-1 ring-powder">Katalog demo</span>
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-navy lg:text-4xl">{place.name}</h1>
        <p className="mt-1 font-medium">{place.price}</p>
        {village ? (
          <Link href={`/village/${village.id}`} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#55799A]">
            <MapPin size={13} /> {village.name} · {place.area}
          </Link>
        ) : (
          <p className="mt-2 flex items-center gap-1 text-xs text-[#55799A]">
            <MapPin size={13} /> {place.area}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {place.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-navy/8 bg-ivory px-2.5 py-1 text-xs text-navy">{tag}</span>
          ))}
        </div>

        <div className="glass-card mt-5 rounded-md p-4 text-xs leading-5 text-ink/55">
          Lokasi rinci dan kontak belum tersedia di katalog demo. Informasi tersebut perlu diverifikasi dan mendapat persetujuan Mitra sebelum dipublikasikan.
        </div>

        <MotionGrid className="mt-5 grid gap-3 lg:grid-cols-2" itemClassName="min-w-0">
          <SaveOfflineButton place={place} />
          {place.cat === "UMKM" ? (
            <p className="flex items-center justify-center rounded-md border border-navy/10 bg-ivory px-3 py-3.5 text-center text-xs text-ink/55">
              Kontak penjual belum tersedia di demo
            </p>
          ) : (
            <>
              <Link
                href={`/checkout/${place.id}`}
                onClick={requireLogin}
                className="flex items-center justify-center gap-2 rounded-md bg-navy py-3.5 text-sm font-semibold text-oat"
              >
                {place.cat === "Guide" ? "Pesan guide" : "Pesan penginapan"}
              </Link>
              <p className="flex items-center justify-center rounded-md border border-navy/10 bg-ivory px-3 py-3.5 text-center text-xs text-ink/55">
                Kontak Mitra belum tersedia di demo
              </p>
            </>
          )}
        </MotionGrid>
      </div>
    </main>
  );
}
