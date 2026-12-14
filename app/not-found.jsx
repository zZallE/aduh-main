import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="soft-mesh mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center px-8 text-center">
      <div className="glass-card grid h-20 w-20 place-items-center rounded-lg">
        <Compass size={34} strokeWidth={1.6} className="text-navy" />
      </div>
      <h1 className="mt-5 font-serif text-2xl font-semibold text-navy">Jalan ini belum ada di peta</h1>
      <p className="mt-2 text-sm text-ink/70">Halaman yang kamu cari tidak ditemukan.</p>
      <Link href="/" className="mt-6 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-oat">
        Kembali ke Beranda
      </Link>
    </main>
  );
}
