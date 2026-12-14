"use client";

import { useState } from "react";
import {
  Bot,
  Check,
  CircleAlert,
  Clock3,
  LoaderCircle,
  MessageSquareText,
  UsersRound,
} from "lucide-react";
import MotionGrid from "@/components/MotionGrid";

const INITIAL_CHAT =
  "Bu Sari: Kami ada 12 tamu dari Jakarta tanggal 20-21 Desember. Mereka ingin paket Desa Sembalun, homestay, dan guide lokal.";

const INITIAL_DISTRIBUTIONS = [
  {
    id: "dist-1",
    group: "Rombongan SMA Negeri 1",
    people: 32,
    destination: "Desa Penglipuran",
    date: "18–19 Januari 2027",
    packageName: "Budaya & kerajinan",
    status: "Menunggu persetujuan",
  },
  {
    id: "dist-2",
    group: "Komunitas Langkah Pagi",
    people: 18,
    destination: "Desa Pentingsari",
    date: "24 Januari 2027",
    packageName: "Jelajah alam",
    status: "Menunggu persetujuan",
  },
];

function extractChatDetails(message) {
  const people = message.match(/(\d+)\s*(?:orang|tamu|peserta|rombongan)/i);
  const date = message.match(/tanggal\s+([^,.]+)/i);
  const village = message.match(/Desa\s+([A-Za-zÀ-ÿ-]+)/i);
  const interests = ["homestay", "guide", "kuliner", "kerajinan", "budaya"]
    .filter((item) => message.toLowerCase().includes(item));

  return {
    contact: message.match(/^([^:]+):/)?.[1]?.trim() || "Warga desa",
    people: people ? Number(people[1]) : null,
    date: date?.[1]?.trim() || "Belum disebutkan",
    destination: village ? `Desa ${village[1]}` : "Perlu dikonfirmasi",
    interests: interests.length ? interests : ["Perlu dikonfirmasi"],
  };
}

export default function AdminPage() {
  const [chat, setChat] = useState(INITIAL_CHAT);
  const [parsedChat, setParsedChat] = useState(null);
  const [error, setError] = useState("");
  const [distributions, setDistributions] = useState(INITIAL_DISTRIBUTIONS);
  const [notice, setNotice] = useState("");
  const [isParsing, setIsParsing] = useState(false);

  const parseChat = (event) => {
    event.preventDefault();
    if (isParsing) return;
    if (!chat.trim()) {
      setError("Masukkan pesan warga terlebih dahulu.");
      setParsedChat(null);
      return;
    }

    const message = chat.trim();
    setError("");
    setNotice("");
    setIsParsing(true);
    window.setTimeout(() => {
      setParsedChat(extractChatDetails(message));
      setIsParsing(false);
    }, 1000);
  };

  const approveDistribution = (id) => {
    const selected = distributions.find((item) => item.id === id);
    if (!selected || selected.status === "Disetujui") return;

    setDistributions((current) =>
      current.map((item) => item.id === id ? { ...item, status: "Disetujui" } : item)
    );
    setNotice(`Distribusi untuk ${selected.group} disetujui.`);
  };

  return (
    <main className="soft-mesh mx-auto min-h-dvh max-w-[1440px] px-5 pb-32 pt-6 lg:px-8 lg:pb-20 lg:pt-10">
      <div className="mx-auto max-w-7xl">
        <section className="mb-6 max-w-3xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#55799A]">
            Human-in-the-loop
          </p>
          <h1 className="mt-2 font-serif text-3xl leading-tight text-navy sm:text-4xl">
            Pengurus desa
          </h1>
          <p className="mt-2 text-sm leading-6 text-ink/60">
            Simulasi ekstraksi kebutuhan dari pesan contoh; periksa hasilnya sebelum menyetujui distribusi tamu.
          </p>
          <p className="mt-3 rounded-sm border border-[#B87333]/20 bg-[#FFF6E8] px-3 py-2 text-[10px] leading-5 text-[#79552D]">
            Mode demo lokal: peran tidak dilindungi autentikasi server dan perubahan tidak dikirim ke layanan desa.
          </p>
        </section>

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <section className="glass-card rounded-lg p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-sm bg-navy text-gold">
                <MessageSquareText size={19} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">Parser aturan demo</p>
                <h2 className="font-serif text-xl text-navy">Ekstraksi chat warga</h2>
              </div>
            </div>

            <form onSubmit={parseChat} className="mt-4">
              <label htmlFor="resident-chat" className="text-xs font-semibold text-navy">
                Pesan atau catatan warga
              </label>
              <textarea
                id="resident-chat"
                value={chat}
                onChange={(event) => setChat(event.target.value)}
                rows={5}
                placeholder="Tempel pesan warga di sini..."
                className="mt-2 w-full resize-y rounded-sm border border-navy/10 bg-white/75 p-3 text-sm leading-6 text-ink outline-none focus:ring-2 focus:ring-navy/15"
              />
              {error && (
                <p role="alert" className="mt-2 flex items-center gap-2 text-xs font-semibold text-[#A9342E]">
                  <CircleAlert size={15} aria-hidden="true" /> {error}
                </p>
              )}
              <button
                type="submit"
                disabled={isParsing}
                aria-busy={isParsing}
                className="ios-control mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-navy px-4 text-sm font-bold text-white transition-all duration-200 hover:bg-navy/90 active:scale-95 disabled:cursor-wait disabled:opacity-85 sm:w-auto"
              >
                {isParsing ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                    <span className="animate-pulse">Mengekstrak...</span>
                  </>
                ) : (
                  <>
                    <Bot size={17} aria-hidden="true" />
                    Ekstrak kebutuhan
                  </>
                )}
              </button>
            </form>

            {parsedChat && (
              <div className="animate-fadeIn mt-4 rounded-md border border-stone-200/90 bg-white p-4 shadow-sm">
                <h3 className="text-sm font-bold text-navy">Hasil ekstraksi</h3>
                <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3 text-xs">
                  <div>
                    <dt className="text-ink/45">Kontak</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{parsedChat.contact}</dd>
                  </div>
                  <div>
                    <dt className="text-ink/45">Jumlah tamu</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums text-ink">
                      {parsedChat.people ? `${parsedChat.people} orang` : "Perlu dikonfirmasi"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink/45">Tanggal</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{parsedChat.date}</dd>
                  </div>
                  <div>
                    <dt className="text-ink/45">Tujuan</dt>
                    <dd className="mt-0.5 font-semibold text-ink">{parsedChat.destination}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-ink/45">Minat layanan</dt>
                    <dd className="mt-0.5 font-semibold capitalize text-ink">{parsedChat.interests.join(", ")}</dd>
                  </div>
                </dl>
                <p className="mt-4 flex items-start gap-2 rounded-sm border border-amber-200 bg-amber-50 p-3 text-[10px] leading-5 text-amber-700">
                  <CircleAlert size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  Hasil parser demo perlu diperiksa pengurus sebelum ditindaklanjuti.
                </p>
              </div>
            )}
          </section>

          <section className="glass-card rounded-lg p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-sm bg-sky/55 text-navy">
                  <UsersRound size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">Human review</p>
                  <h2 className="font-serif text-xl text-navy">Distribusi tamu</h2>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">
                <Clock3 size={13} aria-hidden="true" />
                {distributions.filter((item) => item.status !== "Disetujui").length} menunggu
              </span>
            </div>
            <p className="mt-3 text-[10px] leading-4 text-ink/50">
              Distribusi dan persetujuan ini contoh; status hanya berlaku selama sesi demo.
            </p>

            {notice && (
              <p role="status" className="mt-4 rounded-sm bg-[#EAF5EF] px-3 py-2 text-xs font-semibold text-[#286344]">
                {notice}
              </p>
            )}

            <MotionGrid className="mt-4 grid gap-3" itemClassName="h-full min-w-0">
              {distributions.map((item) => (
                <article key={item.id} className="glass-card rounded-md p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-navy">{item.group}</h3>
                      <p className="mt-1 text-xs text-ink/55">{item.packageName}</p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      item.status === "Disetujui"
                        ? "bg-[#EAF5EF] text-[#286344]"
                        : "border border-amber-200 bg-amber-50 text-amber-700"
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <p className="text-ink/55">
                      Rombongan
                      <span className="mt-1 block font-semibold tabular-nums text-ink">{item.people} orang</span>
                    </p>
                    <p className="text-ink/55">
                      Jadwal
                      <span className="mt-1 block font-semibold text-ink">{item.date}</span>
                    </p>
                    <p className="col-span-2 text-ink/55">
                      Tujuan
                      <span className="mt-1 block font-semibold text-ink">{item.destination}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={item.status === "Disetujui"}
                    onClick={() => approveDistribution(item.id)}
                    className="ios-control mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-navy px-4 text-xs font-bold text-white transition-colors hover:bg-navy/90 disabled:cursor-default disabled:bg-[#EAF5EF] disabled:text-[#286344]"
                  >
                    <Check size={16} aria-hidden="true" />
                    {item.status === "Disetujui" ? "Distribusi disetujui" : "Setujui Distribusi"}
                  </button>
                </article>
              ))}
            </MotionGrid>
          </section>
        </div>

        <p className="mt-5 text-[10px] leading-5 text-ink/45">
          Mode demo tanpa autentikasi dan backend. Persetujuan hanya mengubah tampilan selama sesi ini.
        </p>
      </div>
    </main>
  );
}
