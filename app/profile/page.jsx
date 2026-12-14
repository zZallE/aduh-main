"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, LogIn, LogOut, MapPin, Pencil, Store, UserPlus } from "lucide-react";
import { getSavedPlaces, isLoggedIn, logout } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";
import CountUp from "@/components/CountUp";

export default function Profile() {
  const router = useRouter();
  const [profile, setProfile] = useState({ name: "", contact: "", address: "" });
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const [lastBooking, setLastBooking] = useState(null);
  const [partnerApplication, setPartnerApplication] = useState(null);

  useEffect(() => {
    const authenticated = isLoggedIn();
    setIsAuthenticated(authenticated);
    if (authenticated) {
      setProfile(JSON.parse(localStorage.getItem("desa:profile") || "{}"));
      setSavedCount(getSavedPlaces().length);
      setLastBooking(JSON.parse(localStorage.getItem("desa:lastBooking") || "null"));
      setPartnerApplication(JSON.parse(localStorage.getItem("desa:partnerApplication") || "null"));
    }
    setAuthReady(true);
  }, []);

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-32 pt-8 lg:max-w-3xl lg:px-8 lg:pb-16 lg:pt-10">
      <div className="glass-card flex items-center gap-4 rounded-md p-4">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-navy font-serif text-2xl text-oat">
          {isAuthenticated ? (profile.name || "S").charAt(0).toUpperCase() : "S"}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="font-serif text-xl font-semibold text-navy">
            {isAuthenticated ? profile.name || "Sahabat Desa" : "Profil penjelajah"}
          </h1>
          <p className="truncate text-xs text-ink/60">
            {isAuthenticated
              ? profile.username ? `@${profile.username}` : profile.email || profile.phone || profile.contact || "Lengkapi profilmu"
              : "Masuk untuk mengelola akun dan perjalanan"}
          </p>
        </div>
        {isAuthenticated && (
          <Link href="/profile/edit" className="flex min-h-10 shrink-0 items-center gap-1.5 rounded-sm border border-navy/10 bg-ivory px-3 text-[10px] font-bold text-navy">
            <Pencil size={14} /> Edit
          </Link>
        )}
      </div>
      {authReady && !isAuthenticated && (
        <section className="glass-card mt-4 rounded-md p-5">
          <h2 className="font-serif text-xl text-navy">Mulai perjalananmu</h2>
          <p className="mt-2 text-xs leading-5 text-ink/60">
            Jelajahi desa tanpa masuk. Login diperlukan untuk memesan, menyimpan tempat, atau memakai panduan AI.
          </p>
          <MotionGrid className="mt-4 grid grid-cols-2 gap-2" itemClassName="h-full min-w-0">
            <Link href="/login?next=%2Fprofile" className="flex min-h-11 items-center justify-center gap-2 rounded-sm bg-navy text-xs font-bold text-oat">
              <LogIn size={15} /> Masuk
            </Link>
            <Link href="/register?next=%2Fprofile%2Fedit" className="flex min-h-11 items-center justify-center gap-2 rounded-sm border border-navy/15 bg-ivory text-xs font-bold text-navy">
              <UserPlus size={15} /> Daftar
            </Link>
          </MotionGrid>
        </section>
      )}
      {isAuthenticated && (
        <>
      {profile.address && (
        <div className="glass-card mt-3 flex items-start gap-3 rounded-md p-4">
          <MapPin size={16} className="mt-0.5 shrink-0 text-navy" />
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">Alamat utama</p>
            <p className="mt-1 text-xs leading-5 text-navy">{profile.address}</p>
          </div>
        </div>
      )}
      {partnerApplication && (
        <div className="glass-card mt-3 rounded-md p-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">Status pengajuan Mitra</p>
          <p className="mt-1 text-sm font-bold text-navy">
            {partnerApplication.status === "menunggu-kurasi"
              ? "Menunggu kurasi"
              : partnerApplication.status === "disetujui"
                ? "Disetujui"
                : partnerApplication.status === "ditolak"
                  ? "Ditolak"
                  : "Perlu diperbaiki"}
          </p>
          {partnerApplication.category && (
            <p className="mt-1 text-xs text-ink/55">
              {partnerApplication.category === "penginapan"
                ? "Penginapan"
                : partnerApplication.category === "guide"
                  ? "Guide"
                  : "UMKM"} · {partnerApplication.businessName}
            </p>
          )}
          {partnerApplication.reviewNote && (
            <p className="mt-2 rounded-sm bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
                  Catatan kurasi: {partnerApplication.reviewNote}
            </p>
          )}
        </div>
      )}
      {partnerApplication?.status === "disetujui" ? (
        <button
          type="button"
          onClick={() => router.push("/partner")}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-navy py-3.5 text-sm font-bold text-oat"
        >
          <Store size={17} /> Buka Dashboard Mitra
        </button>
      ) : partnerApplication?.status === "perlu-perbaikan" || partnerApplication?.status === "ditolak" ? (
        <button
          type="button"
          onClick={() => router.push("/partner/apply")}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-navy/15 bg-ivory/70 py-3.5 text-sm font-bold text-navy"
        >
          <Store size={17} />
          Pilih ulang jenis Mitra demo
        </button>
      ) : !partnerApplication && profile.role === "mitra" ? (
        <button
          type="button"
          onClick={() => router.push("/partner")}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-navy py-3.5 text-sm font-bold text-oat"
        >
          <Store size={17} /> Buka Dashboard Mitra Demo
        </button>
      ) : !partnerApplication ? (
        <button
          type="button"
          onClick={() => router.push("/partner/apply")}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-navy/15 bg-ivory/70 py-3.5 text-sm font-bold text-navy"
        >
          <Store size={17} /> Pilih jenis Mitra demo
        </button>
      ) : null}
      <div className="glass-card mt-4 flex items-center gap-3 rounded-md p-4">
        <Bookmark className="text-navy" />
        <div>
          <p className="text-sm font-semibold text-navy"><CountUp value={savedCount} /> tempat tersimpan</p>
          <p className="text-xs text-ink/60">Tersimpan di perangkat ini</p>
        </div>
      </div>
      {lastBooking && (
        <Link href={lastBooking.id ? `/orders/${lastBooking.id}` : "/profile"} className="glass-card mt-3 block rounded-md p-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">Permintaan terakhir · demo</p>
          <p className="mt-1 text-sm font-bold text-navy">{lastBooking.placeName}</p>
          <p className="mt-1 text-xs text-ink/55">
            {lastBooking.date}{lastBooking.people ? ` · ${lastBooking.people} orang` : ""} · tersimpan di perangkat, belum dikirim
          </p>
        </Link>
      )}
      <button
        onClick={() => {
          logout();
          router.replace("/login");
        }}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-md border border-navy/15 bg-ivory/70 py-3.5 text-sm font-semibold text-navy active:bg-powder"
      >
        <LogOut size={17} /> Keluar & hapus data demo
      </button>
        </>
      )}
    </main>
  );
}
