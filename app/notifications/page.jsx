"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Bell, CalendarDays, Clock3 } from "lucide-react";
import MotionGrid from "@/components/MotionGrid";

function formatTime(value) {
  if (!value) return "Baru saja";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Baru saja"
    : date.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
}

export default function Notifications() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const application = JSON.parse(localStorage.getItem("desa:partnerApplication") || "null");
    const booking = JSON.parse(localStorage.getItem("desa:lastBooking") || "null");
    const next = [];

    if (application) {
      const approved = application.status === "disetujui";
      const needsUpdate = application.status === "perlu-perbaikan";
      const rejected = application.status === "ditolak";
      next.push({
        id: "partner-application",
        title: approved ? "Pengajuan Mitra disetujui" : rejected ? "Pengajuan Mitra ditolak" : needsUpdate ? "Pengajuan perlu diperbaiki" : "Pengajuan Mitra diterima",
        text: application.reviewNote || (approved ? "Dashboard Mitra sudah dapat dibuka." : "Status pengajuan: menunggu kurasi."),
        time: formatTime(application.reviewedAt || application.submittedAt),
        href: approved ? "/partner" : "/profile",
        Icon: BadgeCheck,
      });
    }

    if (booking) {
      next.push({
        id: "last-booking",
        title: "Permintaan demo tersimpan",
        text: `${booking.placeName} · belum dikirim ke Mitra`,
        time: `Tanggal kunjungan ${formatTime(booking.date)}`,
        href: booking.id ? `/orders/${booking.id}` : "/profile",
        Icon: CalendarDays,
      });
    }

    setItems(next);
  }, []);

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-32 pt-6 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-10">
      <div className="flex items-center gap-3">
        <Link href="/" aria-label="Kembali" className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-navy"><ArrowLeft size={20} /></Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Pembaruan akun</p>
          <h1 className="font-serif text-xl font-semibold text-navy">Notifikasi</h1>
        </div>
      </div>
      {items.length ? (
        <MotionGrid as="ul" itemAs="li" itemClassName="h-full min-w-0" className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-4">
          {items.map(({ id, Icon, title, text, time, href }) => (
            <Link key={id} href={href} className="glass-card flex h-full gap-3 rounded-md p-4">
              <Icon size={20} className="mt-0.5 shrink-0 text-navy" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-navy">{title}</span>
                <span className="mt-1 block text-xs text-ink/70">{text}</span>
                <span className="mt-2 flex items-center gap-1 text-[10px] text-ink/50"><Clock3 size={12} />{time}</span>
              </span>
            </Link>
          ))}
        </MotionGrid>
      ) : (
        <div className="glass-card mt-6 rounded-md p-5 text-center">
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-powder/70 text-navy"><Bell size={20} /></span>
          <h2 className="mt-3 font-serif text-lg text-navy">Belum ada pembaruan</h2>
          <p className="mt-1 text-xs leading-5 text-ink/55">Status pengajuan Mitra dan pemesanan akan tampil di sini setelah ada aktivitas di prototipe ini.</p>
        </div>
      )}
      <p className="mt-4 text-center text-[9px] text-ink/40">Notifikasi contoh disimpan hanya di perangkat ini.</p>
    </main>
  );
}
