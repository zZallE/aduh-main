"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { createLoginUrl, getPlace, isLoggedIn } from "@/lib/data";
import SuccessToast from "@/components/SuccessToast";
import MotionGrid from "@/components/MotionGrid";

export default function Checkout() {
  const params = useParams();
  const router = useRouter();
  const place = getPlace(params.id);
  const [authorized, setAuthorized] = useState(false);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("1");
  const [toast, setToast] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace(createLoginUrl(`/checkout/${params.id}`));
      return;
    }
    setAuthorized(true);
  }, [params.id, router]);

  if (!authorized) return null;

  if (!place) {
    return (
      <main className="soft-mesh mx-auto flex min-h-dvh max-w-md items-center px-5">
        <div className="glass-card w-full rounded-md p-6 text-center">
          <h1 className="font-serif text-xl text-navy">Pemesanan tidak ditemukan</h1>
          <Link href="/" className="mt-4 inline-block text-sm font-bold text-navy">Kembali</Link>
        </div>
      </main>
    );
  }

  const submit = (event) => {
    event.preventDefault();
    const guestCount = Number(people);
    if (!date || !Number.isInteger(guestCount) || guestCount < 1 || guestCount > 500) {
      setError("Pilih tanggal kunjungan dan jumlah pengunjung yang valid.");
      return;
    }

    const booking = {
      id: `order-${Date.now()}`,
      placeId: place.id,
      placeName: place.name,
      date,
      people: guestCount,
      status: "demo-lokal",
      submittedAt: new Date().toISOString(),
    };
    const requests = JSON.parse(localStorage.getItem("desa:demoRequests") || "[]");
    localStorage.setItem("desa:demoRequests", JSON.stringify([booking, ...requests].slice(0, 50)));
    localStorage.setItem("desa:lastBooking", JSON.stringify(booking));
    setError("");
    setToast(true);
    window.setTimeout(() => router.push(`/orders/${booking.id}`), 1200);
  };

  return (
    <main className="soft-mesh mx-auto min-h-dvh w-full max-w-[1440px] pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-[calc(2rem+env(safe-area-inset-bottom))]">
      <SuccessToast visible={toast} message="Permintaan tersimpan di perangkat" />
      <header className="liquid-glass sticky top-[calc(env(safe-area-inset-top)+0.75rem)] z-40 mx-3 flex h-14 items-center gap-3 rounded-md px-4 lg:mx-auto lg:w-[calc(100%-4rem)] lg:max-w-6xl">
        <Link href={`/place/${place.id}`} aria-label="Kembali" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Pemesanan</p>
          <h1 className="font-serif text-lg text-navy">Checkout</h1>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 pt-4 sm:gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.8fr)] lg:items-start lg:gap-6 lg:px-8 lg:pt-6">
        <aside aria-label="Ringkasan pemesanan" className="grid gap-3 px-5 lg:order-2 lg:sticky lg:top-[calc(env(safe-area-inset-top)+5.5rem)] lg:px-0">
          <section className="glass-card flex gap-3 rounded-md p-3 lg:gap-4 lg:p-4">
            <motion.img layoutId={`place-image-${place.id}`} src={place.img} alt={place.name} className="h-20 w-20 shrink-0 rounded-sm object-cover lg:h-24 lg:w-24" transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }} />
            <div className="min-w-0 py-1">
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">{place.cat}</p>
              <h2 className="mt-1 truncate font-serif text-[16px] text-navy lg:text-lg">{place.name}</h2>
              <p className="mt-1 text-xs font-bold text-navy">{place.price}</p>
            </div>
          </section>
          <p className="rounded-sm border border-[#B87333]/20 bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
            Demo lokal: hanya tanggal dan jumlah pengunjung yang disimpan di browser ini. Permintaan tidak dikirim ke Mitra dan tidak memerlukan data identitas.
          </p>
        </aside>

        <form onSubmit={submit} className="px-5 lg:order-1 lg:px-0">
          <MotionGrid className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-4" itemClassName={(_, index) => index === 0 ? "min-w-0 lg:col-span-2" : "min-w-0"}>
            <section className="glass-card rounded-md p-4 lg:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <CalendarDays size={17} className="text-navy" />
                <h2 className="font-serif text-lg text-navy">Rencana kunjungan</h2>
              </div>
              <label className="block text-[10px] font-bold text-navy">
                Tanggal kunjungan
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="mt-2 h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
                />
              </label>
            </section>

            <section className="glass-card rounded-md p-4">
              <h2 className="mb-3 font-serif text-lg text-navy">Jumlah pengunjung</h2>
              <label className="block text-[10px] font-bold text-navy" htmlFor="booking-people">
                Total orang
                <input
                  id="booking-people"
                  type="number"
                  min="1"
                  max="500"
                  required
                  value={people}
                  onChange={(event) => setPeople(event.target.value)}
                  className="mt-2 h-12 w-full rounded-sm border border-navy/8 bg-ivory px-3 text-sm outline-none"
                />
              </label>
              <p className="mt-3 text-[10px] leading-4 text-ink/50">Tidak perlu memasukkan nama, NIK, alamat, atau nomor telepon.</p>
            </section>
          </MotionGrid>

          {error && (
            <p className="text-reveal mt-3 rounded-sm bg-[#FFF1F0] px-3 py-2 text-xs font-semibold text-[#C2413A]" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="spring-enter mt-5 h-14 w-full rounded-md bg-navy text-sm font-bold text-oat">
            Simpan permintaan demo
          </button>
        </form>
      </div>
    </main>
  );
}
