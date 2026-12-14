"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { createLoginUrl, isLoggedIn, login } from "@/lib/data";

const fieldClass = "glass-card h-12 w-full rounded-sm px-3 text-sm outline-none focus:ring-2 focus:ring-navy/15";

export default function EditProfile() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace(createLoginUrl("/profile/edit"));
      return;
    }

    const profile = JSON.parse(localStorage.getItem("desa:profile") || "{}");
    const contact = profile.contact || "";
    const storedUsername = localStorage.getItem("desa:auth") || "";
    const fallbackUsername = storedUsername.replace(/[^a-zA-Z0-9_]/g, "").slice(0, 20) || "user";
    setForm({
      name: profile.name || "",
      username: profile.username || fallbackUsername,
      email: profile.email || (contact.includes("@") ? contact : ""),
      phone: profile.phone || (!contact.includes("@") ? contact : ""),
      address: profile.address || "",
    });
    setReady(true);
  }, [router]);

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setError("");
    setSaved(false);
  };

  const submit = (event) => {
    event.preventDefault();
    const emailValid = !form.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const phone = form.phone.trim().replace(/[ -]/g, "");
    const phoneValid = !phone || /^\+[1-9]\d{7,14}$/.test(phone);

    if (!form.name.trim() || !/^[a-zA-Z0-9_]{3,20}$/.test(form.username)) {
      setError("Nama wajib diisi. Username harus 3–20 karakter dengan huruf, angka, atau _.");
      return;
    }
    if (!emailValid || !phoneValid || (!form.email.trim() && !form.phone.trim())) {
      setError("Isi email atau nomor WhatsApp yang valid. Kamu dapat mengisi keduanya.");
      return;
    }

    const role = localStorage.getItem("desa:role") || "user";
    const profile = {
      name: form.name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      phone,
      contact: form.email.trim() || phone,
      address: form.address.trim(),
      role,
    };
    localStorage.setItem("desa:profile", JSON.stringify(profile));
    login(profile.username, role);
    setSaved(true);
    setError("");
  };

  if (!ready) return null;

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-md px-5 pb-10 pt-6 lg:max-w-4xl lg:px-8 lg:pt-10">
      <header className="flex items-center gap-3">
        <Link href="/profile" aria-label="Kembali ke profil" className="liquid-glass grid h-10 w-10 place-items-center rounded-full text-navy">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">Pengaturan akun</p>
          <h1 className="font-serif text-xl font-semibold text-navy">Edit profil</h1>
        </div>
      </header>

      <form onSubmit={submit} className="mt-5 grid gap-3 lg:grid-cols-2 lg:gap-4">
        <p className="rounded-sm bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D] lg:col-span-2">
          Mode demo: profil tersimpan di perangkat ini dan kontak tidak diverifikasi.
        </p>
        <label className="block text-[10px] font-bold text-navy">
          Nama lengkap
          <input className={`${fieldClass} mt-2`} autoComplete="name" value={form.name} onChange={update("name")} />
        </label>
        <label className="block text-[10px] font-bold text-navy">
          Username
          <input className={`${fieldClass} mt-2`} autoComplete="username" maxLength={20} value={form.username} onChange={update("username")} />
        </label>
        <label className="block text-[10px] font-bold text-navy">
          Email
          <input className={`${fieldClass} mt-2`} type="email" autoComplete="email" placeholder="nama@email.com" value={form.email} onChange={update("email")} />
        </label>
        <label className="block text-[10px] font-bold text-navy">
          Nomor WhatsApp
          <input className={`${fieldClass} mt-2`} type="tel" autoComplete="tel" placeholder="+62..." value={form.phone} onChange={update("phone")} />
        </label>
        <label className="block text-[10px] font-bold text-navy">
          Alamat (opsional)
          <input className={`${fieldClass} mt-2`} autoComplete="street-address" value={form.address} onChange={update("address")} />
        </label>

        {error && <p className="text-reveal rounded-sm bg-[#FFF1F0] px-3 py-2 text-xs font-semibold text-[#C2413A] lg:col-span-2" role="alert">{error}</p>}
        {saved && <p className="flex items-center gap-2 rounded-sm bg-[#EAF5EF] px-3 py-2 text-xs font-semibold text-[#286344] lg:col-span-2" role="status"><Check size={15} /> Perubahan disimpan di perangkat ini.</p>}

        <button type="submit" className="spring-enter h-12 w-full rounded-md bg-navy text-sm font-bold text-oat lg:col-span-2">
          Simpan perubahan
        </button>
      </form>
    </main>
  );
}
