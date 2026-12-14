"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, ShieldCheck, Store } from "lucide-react";
import { login, safeInternalPath } from "@/lib/data";

const DEMO_ROLES = [
  {
    name: "Demo Wisatawan",
    label: "Wisatawan",
    description: "Jelajahi desa dan paket perjalanan.",
    role: "user",
    href: "/",
    Icon: Compass,
  },
  {
    name: "Demo Mitra UMKM",
    label: "Mitra UMKM",
    description: "Lihat pratinjau portal layanan Mitra.",
    role: "mitra",
    href: "/partner",
    Icon: Store,
  },
  {
    name: "Demo Pengurus Desa",
    label: "Pengurus Desa",
    description: "Tinjau kebutuhan dan distribusi tamu.",
    role: "admin",
    href: "/admin",
    Icon: ShieldCheck,
  },
];

export default function Login() {
  const router = useRouter();
  const [nextPath, setNextPath] = useState("/");

  useEffect(() => {
    setNextPath(safeInternalPath(new URLSearchParams(window.location.search).get("next")));
  }, []);

  function continueAsDemo(account) {
    login(account.name, account.role);
    const savedProfile = JSON.parse(localStorage.getItem("desa:profile") || "{}");
    const profile = {
      ...savedProfile,
      name: savedProfile.name || account.name,
      username: savedProfile.username || account.name.toLowerCase().replace(/\s+/g, "_"),
      role: account.role,
    };

    if (account.role === "mitra") {
      profile.businessName = profile.businessName || "Warung Demo Samasta";
      profile.businessType = profile.businessType || "UMKM";
      profile.address = profile.address || "Desa Sembalun";
    }

    localStorage.setItem("desa:profile", JSON.stringify(profile));
    router.push(account.role === "user" ? nextPath : account.href);
  }

  return (
    <main className="soft-mesh mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-8 pt-16">
      <div className="flex items-center justify-between">
        <Compass size={32} strokeWidth={1.5} className="text-navy" aria-hidden="true" />
        <span className="font-serif text-sm italic text-ink/45">Samasta AI</span>
      </div>
      <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Akses demo</p>
      <h1 className="mt-3 font-serif text-[44px] leading-[0.95] tracking-[-0.045em] text-navy">
        Pilih peran<br />untuk masuk.
      </h1>
      <p className="mt-2 text-sm leading-6 text-ink/70">
        Gunakan akun demo untuk melihat pengalaman tiap peran. Tidak perlu email atau kata sandi.
      </p>
      <p className="mt-3 rounded-sm bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
        Mode demo tanpa autentikasi server. Data tersimpan di browser; jangan gunakan data pribadi.
      </p>

      <section className="mt-7 space-y-3" aria-labelledby="demo-role-heading">
        <h2 id="demo-role-heading" className="text-xs font-bold uppercase tracking-[0.12em] text-ink/50">
          Masuk sebagai
        </h2>
        {DEMO_ROLES.map(({ name, label, description, href, Icon, role }) => (
          <button
            key={role}
            type="button"
            onClick={() => continueAsDemo({ name, href, role })}
            className="glass-card flex min-h-16 w-full items-center gap-3 rounded-md p-3 text-left"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-sky/55 text-navy">
              <Icon size={19} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-navy">{label}</span>
              <span className="mt-0.5 block text-[10px] leading-4 text-ink/55">{description}</span>
            </span>
            <ArrowRight size={17} className="shrink-0 text-navy/55" aria-hidden="true" />
          </button>
        ))}
      </section>

      <p className="mt-auto pt-8 text-center text-sm text-ink/70">
        Ingin menyimpan profil lokal?{" "}
        <Link href={`/register?next=${encodeURIComponent(nextPath)}`} className="font-bold text-navy underline decoration-gold decoration-2 underline-offset-4">
          Buat profil demo
        </Link>
      </p>
    </main>
  );
}
