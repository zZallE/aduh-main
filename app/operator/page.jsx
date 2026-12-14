"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, ClipboardCheck, MapPin, ShieldAlert } from "lucide-react";
import { login, maskIdentity } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";

const CATEGORY_LABELS = {
  penginapan: "Penginapan",
  guide: "Guide",
  umkm: "UMKM",
};

function readApplication() {
  return JSON.parse(localStorage.getItem("desa:partnerApplication") || "null");
}

export default function OperatorPage() {
  const [ready, setReady] = useState(false);
  const [application, setApplication] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setApplication(readApplication());
    setReady(true);
  }, []);

  const decide = (status) => {
    if (!application) return;
    if (status !== "disetujui" && !note.trim()) {
      setError("Tulis alasan agar pemohon tahu apa yang perlu dilakukan.");
      return;
    }

    const updated = {
      ...application,
      status,
      reviewNote: note.trim(),
      reviewedAt: new Date().toISOString(),
    };
    localStorage.setItem("desa:partnerApplication", JSON.stringify(updated));
    if (status === "disetujui") {
      login(localStorage.getItem("desa:auth") || "Sahabat Desa", "mitra");
      const profile = JSON.parse(localStorage.getItem("desa:profile") || "{}");
      localStorage.setItem("desa:profile", JSON.stringify({
        ...profile,
        businessName: updated.businessName,
        businessType: CATEGORY_LABELS[updated.category] || updated.category,
        address: updated.address,
        businessPhone: updated.phone,
        role: "mitra",
      }));
      setNotice("Pengajuan disetujui. Akun lokal ini sekarang berstatus Mitra.");
    } else {
      setNotice(status === "ditolak" ? "Pengajuan ditolak." : "Pengajuan dikembalikan untuk diperbaiki.");
    }
    setApplication(updated);
    setError("");
    setNote("");
  };

  if (!ready) return null;

  const statusLabel = application?.status === "menunggu-kurasi"
    ? "Menunggu kurasi"
    : application?.status === "disetujui"
      ? "Disetujui"
      : application?.status === "ditolak"
        ? "Ditolak"
        : application?.status === "perlu-perbaikan"
          ? "Perlu perbaikan"
          : "";

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-10 pt-5 lg:max-w-5xl lg:px-8 lg:pb-16 lg:pt-10">
      <header className="liquid-glass flex h-14 items-center gap-3 rounded-md px-4">
        <Link href="/" aria-label="Kembali" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Panel Operator</p>
          <h1 className="font-serif text-lg text-navy">Kurasi Mitra</h1>
        </div>
      </header>

      <section className="mt-5">
        <div className="flex items-center gap-2 text-navy">
          <ClipboardCheck size={18} />
          <h2 className="font-serif text-xl">Pengajuan masuk</h2>
        </div>
        <p className="mt-1 text-xs leading-5 text-ink/55">Periksa detail usaha, lalu setujui, minta perbaikan, atau tolak.</p>
      </section>

      {!application ? (
        <div className="glass-card mt-4 rounded-md p-5 text-sm leading-6 text-ink/55">
          Belum ada pengajuan Mitra untuk ditinjau.
        </div>
      ) : (
        <article className="glass-card mt-4 rounded-md p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">
                {CATEGORY_LABELS[application.category] || "Kategori belum diisi"}
              </p>
              <h3 className="mt-1 break-words font-serif text-xl text-navy">{application.businessName}</h3>
            </div>
            <span className="shrink-0 rounded-full bg-powder/70 px-2 py-1 text-[9px] font-bold text-navy">{statusLabel}</span>
          </div>

          <dl className="mt-4 space-y-3 text-xs">
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-ink/40">Lokasi</dt>
              <dd className="mt-1 flex items-start gap-1.5 text-navy"><MapPin size={14} className="mt-0.5 shrink-0" />{application.address}</dd>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-ink/40">Nomor KTP</dt>
                <dd className="mt-1 text-navy">{maskIdentity(application.ktp)}</dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-ink/40">Pengalaman</dt>
                <dd className="mt-1 text-navy">{application.experience}</dd>
              </div>
            </div>
            <div>
              <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-ink/40">Telepon</dt>
              <dd className="mt-1 text-navy">{application.phone}</dd>
            </div>
            {application.description && (
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-ink/40">Deskripsi</dt>
                <dd className="mt-1 leading-5 text-navy">{application.description}</dd>
              </div>
            )}
          </dl>

          {application.reviewNote && (
            <div className="mt-4 rounded-sm bg-[#FFF6E8] p-3 text-xs leading-5 text-[#79552D]">
              <span className="font-bold">Catatan keputusan sebelumnya: </span>{application.reviewNote}
            </div>
          )}

          {application.status === "menunggu-kurasi" && (
            <div className="mt-4 border-t border-navy/8 pt-4">
              <label className="block text-[10px] font-bold text-navy" htmlFor="review-note">
                Catatan untuk pemohon
                <textarea
                  id="review-note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Wajib saat meminta perbaikan atau menolak"
                  className="mt-2 min-h-20 w-full resize-y rounded-sm border border-navy/8 bg-ivory px-3 py-2 text-xs font-normal outline-none"
                />
              </label>
              {error && <p className="mt-2 text-xs font-semibold text-[#C2413A]" role="alert">{error}</p>}
              <MotionGrid className="mt-3 grid grid-cols-2 gap-2" itemClassName="h-full min-w-0">
                <button type="button" onClick={() => decide("perlu-perbaikan")} className="min-h-11 w-full rounded-sm border border-navy/15 bg-ivory px-2 text-[10px] font-bold text-navy">
                  Minta perbaikan
                </button>
                <button type="button" onClick={() => decide("ditolak")} className="min-h-11 w-full rounded-sm border border-[#C2413A]/20 bg-[#FFF1F0] px-2 text-[10px] font-bold text-[#A9342E]">
                  Tolak
                </button>
              </MotionGrid>
              <button type="button" onClick={() => decide("disetujui")} className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-navy text-xs font-bold text-oat">
                <BadgeCheck size={16} /> Setujui Mitra
              </button>
            </div>
          )}
        </article>
      )}

      {notice && <p className="mt-3 rounded-sm bg-[#EAF5EF] px-3 py-2 text-xs font-semibold text-[#286344]" role="status">{notice}</p>}
      <div className="mt-4 flex items-start gap-2 rounded-sm border border-[#B87333]/20 bg-[#FFF6E8] p-3 text-[10px] leading-5 text-[#79552D]">
        <ShieldAlert size={15} className="mt-0.5 shrink-0" />
        <p>Data kurasi saat ini hanya tersimpan di browser ini. Peran Operator harus diberikan oleh sistem server sebelum digunakan sungguhan.</p>
      </div>
    </main>
  );
}
