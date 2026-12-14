"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  CircleDollarSign,
  Compass,
  House,
  MapPin,
  Store,
  UserRound,
} from "lucide-react";
import MotionGrid from "@/components/MotionGrid";

const MODULES = [
  { id: "homestay", label: "Homestay", icon: House },
  { id: "rute", label: "Rute & Wisata", icon: Compass },
  { id: "guide", label: "Guide", icon: UserRound },
  { id: "umkm", label: "UMKM", icon: Store },
];

function PartnerDashboardContent() {
  const searchParams = useSearchParams();
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState({ businessName: "", businessType: "", businessPhone: "" });
  const [module, setModule] = useState("overview");
  const [application, setApplication] = useState(null);
  const [demoRequestCount, setDemoRequestCount] = useState(0);

  useEffect(() => {
    const application = JSON.parse(localStorage.getItem("desa:partnerApplication") || "null");
    const profile = JSON.parse(localStorage.getItem("desa:profile") || "{}");
    const requests = JSON.parse(localStorage.getItem("desa:demoRequests") || "[]");
    setReady(true);
    setProfile(profile);
    setApplication(application);
    setDemoRequestCount(requests.filter((request) => request.placeName === profile.businessName).length);
  }, []);

  useEffect(() => {
    setModule(searchParams.get("tab") || "overview");
  }, [searchParams]);


  const metrics = [
    { label: "Minat demo", value: String(demoRequestCount), icon: CalendarDays },
    { label: "Pendapatan", value: "—", icon: CircleDollarSign },
    { label: "Status", value: "Demo", icon: BadgeCheck },
  ];

  if (!ready) return null;

  const activeModule = MODULES.find((item) => item.id === module);
  const ActiveIcon = activeModule?.icon;

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-28 pt-5 lg:max-w-6xl lg:px-8 lg:pb-16 lg:pt-10">
      <header className="liquid-glass flex h-14 items-center gap-3 rounded-md px-4">
        <Link href="/" aria-label="Kembali" className="grid h-9 w-9 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">
            Portal Mitra{profile.businessType ? ` · ${profile.businessType}` : ""}
          </p>
          <h1 className="truncate font-serif text-lg text-navy">{profile.businessName || "Bisnis Desa"}</h1>
        </div>
        <span className="rounded-full bg-sky/45 px-2 py-1 text-[9px] font-bold text-navy">Mode Demo</span>
      </header>

      {module === "overview" && (
        <>
          <section className="mt-5">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#55799A]">Status Mitra</p>
            <h2 className="mt-1 font-serif text-[24px] leading-tight text-navy">Ringkasan bisnis</h2>
            <MotionGrid className="mt-4 grid grid-cols-3 gap-2 lg:gap-4" itemClassName="h-full min-w-0">
              {metrics.map(({ label, value, icon: Icon }) => (
                <div key={label} className="glass-card h-full min-h-[96px] rounded-md p-3 lg:p-4">
                  <Icon size={15} className="text-navy" />
                  <p className="mt-3 font-serif text-[17px] leading-none text-navy">{value}</p>
                  <p className="mt-1 text-[8px] text-ink/45">{label}</p>
                </div>
              ))}
            </MotionGrid>
            <p className="mt-2 text-[9px] leading-4 text-ink/45">
              Minat demo dihitung lokal di browser ini. Pendapatan dan dampak ekonomi nyata belum terukur.
            </p>
          </section>

          <section className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-serif text-lg text-navy">Kelola layanan</h2>
              <Link href="/partner?tab=pesanan" className="text-[9px] font-bold text-navy/50">Pesanan masuk</Link>
            </div>
            <MotionGrid className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" itemClassName="h-full min-w-0">
              {MODULES.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setModule(id)}
                  className="glass-card flex h-full w-full min-h-[112px] flex-col justify-between rounded-md p-4 text-left"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-sm bg-sky/55 text-navy">
                    <Icon size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy">{label}</p>
                    <p className="mt-1 text-[9px] text-ink/45">Pratinjau modul</p>
                  </div>
                </button>
              ))}
            </MotionGrid>
          </section>
        </>
      )}

      {activeModule && (
        <section className="mt-5">
          <div className="mb-3 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-sm bg-sky/55 text-navy">
              {ActiveIcon && <ActiveIcon size={18} />}
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/40">Kelola Mitra</p>
              <h2 className="font-serif text-xl text-navy">{activeModule.label}</h2>
            </div>
          </div>

          <div className="glass-card rounded-md p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-navy">{profile.businessName || "Nama layanan"}</p>
                <p className="mt-1 text-[10px] text-ink/50">{profile.businessType || activeModule.label}</p>
              </div>
              <span className="rounded-full bg-sky/45 px-2 py-1 text-[9px] font-bold text-navy">Mode Demo</span>
            </div>
            <p className="mt-4 rounded-sm bg-ivory px-3 py-2 text-[10px] leading-5 text-ink/55">
              Pengelolaan dan penambahan listing belum tersedia di prototipe.
            </p>
          </div>
        </section>
      )}

      {module === "pesanan" && (
        <section className="mt-5">
          <h2 className="mb-3 font-serif text-xl text-navy">Pemesanan masuk</h2>
          <div className="glass-card rounded-md p-5 text-xs leading-5 text-ink/55">
            Inbox belum terhubung. Permintaan demo tidak dikirim ke Mitra; hanya jumlah minat lokal di browser ini yang dihitung.
          </div>
        </section>
      )}

      {module === "profil" && (
        <section className="mt-5">
          <h2 className="mb-3 font-serif text-xl text-navy">Profil bisnis</h2>
          <div className="glass-card rounded-md p-4">
            <p className="text-sm font-bold text-navy">{profile.businessName || "Bisnis Desa"}</p>
            <p className="mt-1 text-xs text-ink/50">{profile.businessType || "Jenis bisnis belum dipilih"}</p>
            <p className="mt-3 flex items-center gap-2 text-xs text-navy"><MapPin size={14} /> {profile.address || "Alamat belum diisi"}</p>
            {application?.reviewedAt && (
              <p className="mt-3 text-[10px] text-ink/45">
                Disetujui {new Date(application.reviewedAt).toLocaleDateString("id-ID")}
              </p>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

export default function PartnerDashboard() {
  return (
    <Suspense fallback={<main className="soft-mesh min-h-dvh" />}>
      <PartnerDashboardContent />
    </Suspense>
  );
}
