"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { login, safeInternalPath } from "@/lib/data";

const field = "glass-card w-full rounded-md px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-navy/15";

export default function Register() {
  const router = useRouter();
  const [nextPath, setNextPath] = useState("/");
  const [form, setForm] = useState({
    name: "",
    username: "",
    contact: "",
  });
  const [error, setError] = useState("");
  const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact.trim());
  const phone = form.contact.trim().replace(/[ -]/g, "");
  const phoneLike = /^\+[1-9]\d{7,14}$/.test(phone);

  useEffect(() => {
    setNextPath(safeInternalPath(new URLSearchParams(window.location.search).get("next")));
  }, []);

  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setError("");
  };

  function createDemoProfile(event) {
    event.preventDefault();
    if (!form.name.trim() || !/^[a-zA-Z0-9_]{3,20}$/.test(form.username.trim())) {
      setError("Isi nama dan username 3–20 karakter (huruf, angka, atau _).");
      return;
    }
    if (form.contact.trim() && !emailLike && !phoneLike) {
      setError("Masukkan email atau nomor WhatsApp yang valid, atau kosongkan kontak.");
      return;
    }

    const contact = emailLike ? form.contact.trim().toLowerCase() : phone;
    const profile = {
      name: form.name.trim(),
      username: form.username.trim(),
      email: emailLike ? contact : "",
      phone: phoneLike ? contact : "",
      contact,
      address: "",
      role: "user",
    };

    login(profile.username, "user");
    localStorage.setItem("desa:profile", JSON.stringify(profile));
    router.push(nextPath);
  }

  return (
    <main className="soft-mesh mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-8 pt-8 lg:pt-12">
      <Link href="/login" aria-label="Kembali ke pilihan akun demo" className="mb-8 grid h-10 w-10 place-items-center rounded-full text-navy">
        <ArrowLeft size={20} />
      </Link>
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Profil lokal</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-navy">Buat profil demo</h1>
      <p className="mt-2 text-sm leading-6 text-ink/70">
        Profil ini hanya disimpan di browser untuk keperluan demo.
      </p>
      <p className="mt-3 rounded-sm bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
        Tidak ada verifikasi akun. Gunakan data contoh, bukan data pribadi.
      </p>
      <form onSubmit={createDemoProfile} className="mt-6 space-y-3">
        {error && <p className="text-reveal text-xs font-semibold text-[#C2413A]" role="alert">{error}</p>}
        <input
          className={field}
          placeholder="Nama lengkap"
          autoComplete="name"
          value={form.name}
          onChange={set("name")}
        />
        <input
          className={field}
          placeholder="Username"
          autoComplete="username"
          maxLength={20}
          value={form.username}
          onChange={set("username")}
        />
        <input
          className={field}
          placeholder="Email atau nomor WhatsApp (+628...) · opsional"
          autoComplete="email"
          value={form.contact}
          onChange={set("contact")}
        />
        <button className="spring-enter w-full rounded-md bg-navy py-4 font-semibold text-oat">
          Buat profil dan lanjut
        </button>
      </form>
      <p className="mt-auto pt-8 text-center text-sm text-ink/70">
        Ingin mencoba peran lain?{" "}
        <Link href={`/login?next=${encodeURIComponent(nextPath)}`} className="font-bold text-navy underline decoration-gold decoration-2 underline-offset-4">
          Pilih akun demo
        </Link>
      </p>
    </main>
  );
}
