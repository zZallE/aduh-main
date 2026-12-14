"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Send, Bookmark, MapPin, Store } from "lucide-react";
import OfflineBanner from "@/components/OfflineBanner";
import { createLoginUrl, FEED, getSavedPlaces, getVillage, isLoggedIn, toggleSavedPlace } from "@/lib/data";
import MotionGrid from "@/components/MotionGrid";

const CHIPS = [
  "Homestay view sawah < 250rb",
  "Kuliner khas Sunda",
  "Desa Sembalun",
  "Pilih jenis Mitra demo",
];
const BACK_CHIPS = ["Kembali cari Homestay", "Cari Guide lokal", "Kuliner & UMKM"];
const THREADS = {
  explore: [
    { role: "ai", text: "Tanya soal desa, penginapan, guide, atau UMKM. Prototipe ini mencocokkan kata kunci dengan katalog contoh, bukan AI generatif." },
  ],
  contribute: [],
};

const OFF_TOPIC = /python|kode|coding|presiden|saham|crypto|pr matematika/i;
const SEARCH_STOP_WORDS = ["cari", "dekat", "sekitar", "yang", "untuk", "dengan", "desa", "lokal", "saya", "mau", "ingin", "tolong"];

function findMatches(query) {
  const terms = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(/\s+/)
    .filter((term) => term.length > 2 && !SEARCH_STOP_WORDS.includes(term));

  if (!terms.length) return [];

  return FEED.map((place) => {
    const village = getVillage(place.villageId);
    const searchable = [place.name, place.cat, place.tags.join(" "), place.area, village?.name || ""]
      .join(" ")
      .toLowerCase();
    const score = terms.filter((term) => searchable.includes(term)).length;
    return { place, score };
  })
    .filter((result) => result.score > 0)
    .sort((left, right) => right.score - left.score)
    .map((result) => result.place);
}

function AiBubble({ children }) {
  return (
    <div className="flex max-w-[92%] gap-2">
      <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-[10px_10px_10px_4px] bg-powder text-navy">
        <Sparkles size={13} className="text-gold" />
      </span>
      <div className="min-w-0 space-y-2">{children}</div>
    </div>
  );
}

const aiText = "rounded-md border border-powder/80 bg-ivory px-3.5 py-3 text-sm leading-relaxed text-ink";

function Cards({ items }) {
  const [savedIds, setSavedIds] = useState([]);

  useEffect(() => {
    setSavedIds(getSavedPlaces().map((place) => place.id));
  }, []);

  return (
    <div className="nested-scroll-x -mr-4 flex snap-x gap-3 overflow-x-auto pb-1 pr-4 no-scrollbar">
      {items.map((place, index) => (
        <motion.article
          key={place.id}
          layout
          initial={{ opacity: 0, x: 18, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: index * 0.055, type: "spring", stiffness: 340, damping: 28 }}
          className="tilt-card w-56 shrink-0 snap-start overflow-hidden rounded-md border border-powder bg-ivory"
        >
          <motion.img layoutId={`place-image-${place.id}`} src={place.img} alt={place.name} className="h-28 w-full object-cover" transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }} />
          <div className="space-y-1 p-3">
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold">{place.cat}</span>
            <h3 className="truncate font-serif text-[17px] text-navy">{place.name}</h3>
            <p className="flex items-center gap-1 truncate text-[9px] text-ink/50">
              <MapPin size={11} /> {getVillage(place.villageId)?.name || place.area}
            </p>
            <p className="text-xs text-ink/70">{place.price}</p>
            <div className="flex items-center gap-2 pt-1">
              <Link href={`/place/${place.id}`} className="flex-1 rounded-lg bg-navy py-2 text-center text-xs font-semibold text-oat">Lihat Detail</Link>
              <button
                type="button"
                aria-label={savedIds.includes(place.id) ? "Hapus dari simpanan" : "Simpan tempat"}
                aria-pressed={savedIds.includes(place.id)}
                onClick={() => {
                  const result = toggleSavedPlace(place);
                  setSavedIds(result.places.map((savedPlace) => savedPlace.id));
                }}
                className="rounded-lg border border-powder p-2 text-navy active:bg-powder"
              >
                <Bookmark size={16} fill={savedIds.includes(place.id) ? "currentColor" : "none"} />
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function OutOfScope({ onPick }) {
  return (
    <div className="rounded-md border border-powder bg-powder/55 p-3.5 text-sm text-navy">
      <p className="font-semibold">Maaf, itu di luar keahlianku</p>
      <p className="mt-1 text-ink/80">Aku fokus membantu soal desa, homestay, guide, dan UMKM lokal.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {BACK_CHIPS.map((chip) => (
          <button key={chip} onClick={() => onPick(chip)} className="rounded-full border border-navy/20 bg-ivory px-3 py-1.5 text-xs font-medium active:bg-powder">{chip}</button>
        ))}
      </div>
    </div>
  );
}

function ChatContent() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [mode, setMode] = useState("explore");
  const [threads, setThreads] = useState(THREADS);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const contribute = mode === "contribute";
  const messages = threads[mode];

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace(createLoginUrl("/chat"));
      return;
    }
    setAuthorized(true);
  }, [router]);

  useEffect(() => {
    if (sessionStorage.getItem("desa:mode") === "contribute") {
      setMode("contribute");
      sessionStorage.removeItem("desa:mode");
    }
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, mode]);

  function push(...items) {
    setThreads((current) => ({
      ...current,
      [mode]: [...current[mode], ...items],
    }));
  }

  function send(value = text) {
    if (!value.trim()) return;
    const matches = findMatches(value);
    const reply = OFF_TOPIC.test(value)
      ? { role: "ai", kind: "oos" }
      : matches.length
        ? { role: "ai", kind: "cards", text: "Hasil dari katalog contoh:", items: matches }
        : { role: "ai", text: "Belum ada yang cocok di katalog contoh. Coba kata seperti Sembalun, homestay, guide, atau kuliner." };
    push({ role: "user", text: value });
    setText("");
    setTyping(true);
    window.setTimeout(() => {
      push(reply);
      setTyping(false);
    }, 650);
  }

  if (!authorized) return null;

  return (
    <div className="soft-mesh mx-auto flex h-dvh w-full max-w-md flex-col text-ink lg:max-w-5xl">
      <OfflineBanner />
      <header className="liquid-glass mx-3 mt-3 rounded-md px-4 pb-3 pt-3">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Kembali" className="-ml-1 p-1 text-navy"><ArrowLeft size={22} /></Link>
          <div className="min-w-0">
            <h1 className="font-bold leading-tight text-navy">Pemandu Desa</h1>
            <span className="mt-0.5 inline-block text-[10px] text-ink/45">Prototipe lokal · pencocokan kata kunci katalog</span>
          </div>
        </div>
        <div role="tablist" className="mt-3 grid grid-cols-2 gap-1 rounded-sm bg-white/70 p-1 text-xs font-semibold">
          {[["explore", "Cari Wisata"], ["contribute", "Mode Mitra Demo"]].map(([key, label]) => {
            const on = mode === key;
            return (
              <motion.button
                key={key}
                role="tab"
                aria-selected={on}
                onClick={() => setMode(key)}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={`ios-control relative flex items-center justify-center rounded-sm py-2 ${on ? "text-oat shadow-sm" : "text-navy/70"}`}
              >
                {on && <motion.span layoutId="chat-mode-active" className="absolute inset-0 rounded-sm bg-navy" transition={{ type: "spring", stiffness: 360, damping: 30 }} />}
                <span className="relative z-10">{label}</span>
              </motion.button>
            );
          })}
        </div>
      </header>

      <main className="nested-scroll-y flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {contribute && (
          <section className="glass-card mx-auto mt-8 max-w-sm rounded-md p-5 text-center">
            <Store size={22} className="mx-auto text-navy" />
            <h2 className="mt-3 font-serif text-xl text-navy">Coba Dashboard Mitra Demo</h2>
            <p className="mt-2 text-xs leading-5 text-ink/55">
              Pilih jenis layanan untuk melihat dashboard dengan profil contoh. Tidak perlu mengisi data usaha, nomor telepon, atau KTP.
            </p>
          </section>
        )}
        {mode === "explore" && (
          <div className="spring-enter mb-5 pt-4 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-white/80 bg-sky/55 text-navy shadow-[0_12px_30px_rgba(36,55,65,.10)]">
              <Sparkles size={21} className="text-navy" />
            </div>
            <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.16em] text-[#55799A]">
              Pemandu lokal
            </p>
            <h2 className="mx-auto mt-1 max-w-[280px] font-serif text-[26px] leading-[1.02] text-navy">
              Mau mencari pengalaman desa apa hari ini?
            </h2>
            <MotionGrid className="mt-4 grid grid-cols-2 gap-2 text-left" itemClassName="h-full min-w-0">
              {[
                ["Homestay", "View sawah, budget aman"],
                ["Kuliner", "Rasa khas sekitar sini"],
              ].map(([title, subtitle]) => (
                <button
                  key={title}
                  type="button"
                  onClick={() => send(title === "Homestay" ? "Homestay view sawah < 250rb" : "Kuliner khas dekat sini")}
                  className="glass-card h-full w-full min-h-[78px] rounded-md p-3 text-left"
                >
                  <p className="text-[11px] font-bold text-navy">{title}</p>
                  <p className="mt-1 text-[9px] leading-tight text-ink/45">{subtitle}</p>
                </button>
              ))}
            </MotionGrid>
          </div>
        )}
        {messages.map((message, index) =>
          message.role === "user" ? (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, x: 10, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="flex justify-end"
            >
              <p className="max-w-[80%] rounded-md bg-navy px-3.5 py-3 text-sm text-oat">{message.text}</p>
            </motion.div>
          ) : (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, x: -12, y: 4 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: index === messages.length - 1 ? 0.06 : 0, type: "spring", stiffness: 340, damping: 28 }}
              className="max-w-[92%]"
            >
              <AiBubble>
                {message.text && <p className={aiText}>{message.text}</p>}
                {message.kind === "cards" && <Cards items={message.items} />}
                {message.kind === "oos" && <OutOfScope onPick={(chip) => { setMode("explore"); send(chip); }} />}
              </AiBubble>
            </motion.div>
          )
        )}
        {typing && (
          <div className="flex max-w-[92%] gap-2" aria-label="Mencari katalog">
            <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-[10px_10px_10px_4px] bg-powder text-navy">
              <Sparkles size={13} className="text-gold" />
            </span>
            <div className="flex h-9 items-center gap-1 rounded-md border border-powder bg-ivory px-3.5">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </main>

      <footer className="liquid-glass relative rounded-t-lg pb-[env(safe-area-inset-bottom)]">
        {contribute ? (
          <div className="px-4 py-3">
            <Link href="/partner/apply" className="flex min-h-11 items-center justify-center rounded-sm bg-navy text-xs font-bold text-oat">
              Pilih Jenis Mitra Demo
            </Link>
          </div>
        ) : (
          <>
            <div className="nested-scroll-x flex gap-2 overflow-x-auto px-4 pt-3 [scrollbar-width:none]">
              {CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    if (chip === "Pilih jenis Mitra demo") setMode("contribute");
                    else send(chip);
                  }}
                  className="ios-control flex shrink-0 items-center justify-center rounded-full border border-powder bg-ivory px-3 text-xs text-navy"
                >
                  {chip}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 px-3 py-3">
              <input
                value={text}
                onChange={(event) => setText(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && send()}
                placeholder="Cari desa, homestay, guide, UMKM..."
                className="min-w-0 flex-1 rounded-lg border border-powder bg-ivory px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-navy/20"
              />
              <motion.button
                type="button"
                onClick={() => send()}
                whileTap={{ scale: 0.88 }}
                aria-label="Cari"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-gold shadow-sm"
              >
                <Send size={18} />
              </motion.button>
            </div>
          </>
        )}
      </footer>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<main className="min-h-dvh bg-oat" />}>
      <ChatContent />
    </Suspense>
  );
}
