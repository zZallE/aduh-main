"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, CalendarDays, CheckCircle2 } from "lucide-react";
import { getPlace, isLoggedIn } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";

export default function OrderDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace("/login");
      return;
    }
    const savedBooking = JSON.parse(localStorage.getItem("desa:lastBooking") || "null");
    if (savedBooking?.id === id) setBooking(savedBooking);
    setReady(true);
  }, [id, router]);

  if (!ready) return null;

  const place = booking ? getPlace(booking.placeId) : null;

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-10 pt-5">
      <header className="liquid-glass flex h-14 items-center gap-3 rounded-md px-4">
        <Link href="/" aria-label="Kembali ke beranda" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Pemesanan demo</p>
          <h1 className="font-serif text-lg text-navy">Detail permintaan</h1>
        </div>
      </header>

      {booking ? (
        <>
          <section className="glass-card mt-5 rounded-md p-5 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#EAF5EF] text-[#286344]">
              <CheckCircle2 size={24} />
            </span>
            <h2 className="mt-3 font-serif text-xl text-navy">Permintaan tersimpan</h2>
            <p className="mt-2 text-xs leading-5 text-ink/55">
              Data ini hanya tersimpan di browser ini dan belum dikirim ke Mitra. Jumlah minat demo dapat terlihat di dashboard demo pada browser yang sama.
            </p>
          </section>

          <section className="glass-card mt-3 rounded-md p-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">Tempat</p>
            <h3 className="mt-1 font-serif text-lg text-navy">{booking.placeName}</h3>
            {place && <p className="mt-1 text-xs text-ink/55">{place.cat} · {place.area}</p>}
            <div className="mt-4 flex items-center gap-2 text-xs text-navy">
              <CalendarDays size={15} /> Tanggal kunjungan: {booking.date}
            </div>
            {booking.people && <p className="mt-2 text-xs text-navy">Jumlah pengunjung: {booking.people} orang</p>}
            <p className="mt-3 border-t border-navy/8 pt-3 text-[10px] text-ink/50">
              Status demo: belum dikirim ke Mitra
            </p>
          </section>
        </>
      ) : (
        <section className="glass-card mt-5 rounded-md p-5 text-center">
          <AlertCircle size={24} className="mx-auto text-[#A9342E]" />
          <h2 className="mt-3 font-serif text-xl text-navy">Permintaan tidak ditemukan</h2>
          <p className="mt-2 text-xs leading-5 text-ink/55">
            Detail ini hanya tersedia pada perangkat yang membuat permintaan demo tersebut.
          </p>
        </section>
      )}

      <MotionGrid className="mt-4 grid grid-cols-2 gap-2" itemClassName="h-full min-w-0">
        <Link href="/" className="flex min-h-11 items-center justify-center rounded-sm border border-navy/15 bg-ivory text-xs font-bold text-navy">
          Jelajahi lagi
        </Link>
        <Link href="/profile" className="flex min-h-11 items-center justify-center rounded-sm bg-navy text-xs font-bold text-oat">
          Buka Profil
        </Link>
      </MotionGrid>
    </main>
  );
}
