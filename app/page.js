"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  House,
  LoaderCircle,
  Search,
  Sparkles,
  Store,
  Utensils,
} from "lucide-react";
import { VILLAGES, FEED } from "@/lib/data";
import ScrollReveal from "@/components/ScrollReveal";
import CountUp from "@/components/CountUp";
import MotionGrid from "@/components/MotionGrid";

const FILTERS = {
  Semua: null,
  Homestay: (place) => place.cat === "Homestay",
  "Local Guide": (place) => place.cat === "Guide",
  "UMKM Kuliner": (place) => place.cat === "UMKM" && place.tags.some((tag) => tag.toLowerCase().includes("kuliner")),
  UMKM: (place) => place.cat === "UMKM",
};

export default function Dashboard() {
  const router = useRouter();
  const [filter, setFilter] = useState("Semua");
  const [selectedVillage, setSelectedVillage] = useState(null);
  const [query, setQuery] = useState("");
  const [heroIndex, setHeroIndex] = useState(0);
  const [people, setPeople] = useState("25");
  const [days, setDays] = useState("2");
  const [budget, setBudget] = useState("20000000");
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % VILLAGES.length);
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const list = useMemo(
    () =>
      FEED.filter(
        (place) =>
          (!FILTERS[filter] || FILTERS[filter](place)) &&
          (!selectedVillage || place.villageId === selectedVillage) &&
          (place.name + place.cat + place.tags.join(" ") + place.area + (VILLAGES.find((village) => village.id === place.villageId)?.name || ""))
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [filter, query, selectedVillage]
  );

  const metrics = [
    { value: FEED.length, suffix: "", label: "Tempat lokal", color: "text-forest" },
    { value: FEED.filter((place) => place.cat === "Guide").length, suffix: "", label: "Guide lokal", color: "text-terracotta" },
    { value: Math.round((FEED.filter((place) => place.verified).length / FEED.length) * 100), suffix: "%", label: "Listing demo terkurasi", color: "text-[#647847]" },
  ];

  const categories = [
    { label: "Homestay", icon: House, filter: "Homestay" },
    { label: "Kuliner", icon: Utensils, filter: "UMKM Kuliner" },
    { label: "Guide", icon: Compass, filter: "Local Guide" },
    { label: "UMKM", icon: Store, filter: "UMKM" },
  ];

  const resetFilters = () => {
    setFilter("Semua");
    setSelectedVillage(null);
    setQuery("");
  };

  const selectVillage = (villageId) => {
    setSelectedVillage((current) => current === villageId ? null : villageId);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const findPackages = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ people, days, budget });
    const destination = `/hasil-paket?${params.toString()}`;
    setIsSearching(true);
    window.setTimeout(() => router.push(destination), 1000);
  };

  return (
    <main className="soft-mesh mx-auto min-h-dvh w-full max-w-[1440px] pb-32 lg:pb-20">
      <section className="mx-auto max-w-7xl px-5 pt-6 lg:px-8 lg:pt-10">
        <div className="mb-4 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest">
            Orkestrasi perjalanan desa
          </p>
          <h1 className="mt-2 font-serif text-3xl leading-tight text-forest sm:text-4xl">
            Rencanakan perjalanan rombongan
          </h1>
          <p className="mt-2 text-sm leading-6 text-ink/60">
            Pilih jumlah orang, durasi, dan budget untuk melihat estimasi paket dari katalog contoh.
          </p>
        </div>

        <form
          onSubmit={findPackages}
          className="glass-card grid gap-3 rounded-lg p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1.2fr_auto] lg:items-end lg:gap-4"
        >
          <label className="block text-xs font-semibold text-forest">
            Jumlah orang
            <span className="mt-1.5 flex h-12 items-center rounded-sm border border-forest/10 bg-white/75 px-3">
              <input
                type="number"
                min="1"
                max="500"
                required
                value={people}
                onChange={(event) => setPeople(event.target.value)}
                className="w-full bg-transparent text-sm tabular-nums outline-none"
                aria-label="Jumlah orang"
              />
              <span className="text-xs font-medium text-ink/45">orang</span>
            </span>
          </label>
          <label className="block text-xs font-semibold text-forest">
            Durasi
            <span className="mt-1.5 flex h-12 items-center rounded-sm border border-forest/10 bg-white/75 px-3">
              <input
                type="number"
                min="1"
                max="30"
                required
                value={days}
                onChange={(event) => setDays(event.target.value)}
                className="w-full bg-transparent text-sm tabular-nums outline-none"
                aria-label="Durasi hari"
              />
              <span className="text-xs font-medium text-ink/45">hari</span>
            </span>
          </label>
          <label className="block text-xs font-semibold text-forest sm:col-span-2 lg:col-span-1">
            Maksimal budget rombongan
            <span className="mt-1.5 flex h-12 items-center gap-2 rounded-sm border border-forest/10 bg-white/75 px-3">
              <span className="text-xs font-medium text-ink/45">Rp</span>
              <input
                type="number"
                min="100000"
                step="100000"
                required
                value={budget}
                onChange={(event) => setBudget(event.target.value)}
                className="w-full bg-transparent text-sm tabular-nums outline-none"
                aria-label="Maksimal budget dalam rupiah"
              />
            </span>
          </label>
          <button
            type="submit"
            disabled={isSearching}
            aria-busy={isSearching}
            className="ios-control min-h-12 rounded-sm bg-forest px-5 text-sm font-bold text-white transition-all duration-200 hover:bg-forest/90 active:scale-95 disabled:cursor-wait disabled:opacity-85 sm:col-span-2 lg:col-span-1"
          >
          {isSearching ? (
            <span className="inline-flex items-center justify-center gap-2">
              <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
              <span className="animate-pulse">Mencari paket...</span>
            </span>
          ) : "Cari paket"}
          </button>
        </form>
      </section>

      <ScrollReveal className="mx-auto max-w-7xl px-5 pt-4 lg:px-8 lg:pt-8">
        <label className="liquid-glass flex h-12 w-full items-center gap-3 rounded-md px-4 lg:h-14">
          <Search size={17} className="text-forest/55" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari desa, homestay, atau kuliner"
            className="w-full bg-transparent text-[13px] outline-none placeholder:text-ink/35 lg:text-sm"
          />
        </label>
      </ScrollReveal>

      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-8 lg:px-8">
        <div className="lg:col-span-8">
          <section className="px-5 pt-5 lg:px-0 lg:pt-0">
            <div className="liquid-glass relative h-[220px] overflow-hidden rounded-lg shadow-soft lg:h-[340px]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={VILLAGES[heroIndex].id}
                  layoutId={`village-image-${VILLAGES[heroIndex].id}`}
                  src={VILLAGES[heroIndex].img}
                  alt={VILLAGES[heroIndex].name}
                  initial={{ opacity: 0, scale: 1.025 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/45 to-forest/5" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-forest/10" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={VILLAGES[heroIndex].name}
                  initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -4, filter: "blur(3px)" }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 bottom-0 max-w-[340px] p-5 text-oat lg:max-w-xl lg:p-8"
                >
                  <p className="inline-flex items-center rounded-full border border-white/20 bg-forest/25 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#F0D69F] backdrop-blur-sm lg:text-[10px]">
                    {VILLAGES[heroIndex].area}
                  </p>
                  <h2 className="mt-3 font-serif text-[27px] leading-[1.02] tracking-[-0.03em] lg:mt-2 lg:text-[42px]">
                    {VILLAGES[heroIndex].name}
                  </h2>
                  <p className="mt-2 hidden max-w-[300px] text-[10px] leading-5 text-white/80 lg:block lg:text-xs">
                    Temukan pengalaman lokal, cerita warga, dan suasana desa yang berbeda.
                  </p>
                  <Link
                    href={`/village/${VILLAGES[heroIndex].id}`}
                    className="liquid-glass mt-4 inline-flex h-10 items-center gap-2 rounded-sm px-4 text-[11px] font-bold text-forest transition-transform hover:-translate-y-0.5 lg:h-11 lg:px-5 lg:text-xs"
                  >
                    <Sparkles size={14} className="text-gold" />
                    Lihat desa
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </div>

        <section className="px-5 pt-3 lg:col-span-4 lg:flex lg:h-full lg:flex-col lg:px-0 lg:pt-0">
          <MotionGrid className="grid grid-cols-3 gap-2 lg:h-full lg:flex-1 lg:grid-cols-1 lg:grid-rows-3 lg:gap-3" itemClassName="h-full min-w-0">
            {metrics.map((metric) => (
              <div key={metric.label} className="glass-card flex h-full min-h-[82px] items-center justify-center rounded-md px-3 py-3 lg:min-h-0 lg:px-4 lg:py-4">
                <div className="grid w-full grid-cols-1 justify-items-center lg:w-[13.5rem] lg:grid-cols-[4rem_minmax(0,1fr)] lg:justify-items-stretch lg:gap-3">
                  <p className={`w-full text-center font-serif text-[20px] leading-none lg:text-left lg:text-[28px] ${metric.color}`}>
                    <CountUp value={metric.value} />
                    {metric.suffix}
                  </p>
                  <p className="mt-1.5 text-center text-[9px] leading-tight text-ink/60 lg:mt-0 lg:text-left lg:text-xs">{metric.label}</p>
                </div>
              </div>
            ))}
          </MotionGrid>
          <p className="mt-2 text-right text-[9px] text-ink/40 lg:text-left">Katalog demo; bukan dampak ekonomi nyata</p>
        </section>

      <section className="px-5 pt-5 lg:col-span-8 lg:px-0 lg:pt-0">
        <div className="mb-3 flex min-h-[42px] items-end justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-forest">Filter berdasarkan desa</p>
            <h2 className="mt-1 font-serif text-[18px] text-forest">Desa pilihan</h2>
          </div>
        </div>
        <MotionGrid className="nested-scroll-x -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar lg:mx-0 lg:grid lg:auto-rows-[160px] lg:grid-cols-3 lg:overflow-visible lg:px-0" itemClassName="h-full w-36 min-w-0 shrink-0 lg:h-full lg:w-auto">
          {VILLAGES.map((village) => (
            <button
              key={village.id}
              type="button"
              aria-pressed={selectedVillage === village.id}
              onClick={() => selectVillage(village.id)}
              className={`group relative h-28 w-full shrink-0 overflow-hidden rounded-md border border-transparent text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-terracotta/50 hover:shadow-lg lg:h-full ${
                selectedVillage === village.id ? "ring-2 ring-gold ring-offset-2 ring-offset-oat" : ""
              }`}
            >
              <img src={village.img} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
              {selectedVillage === village.id && (
                <span className="absolute right-2 top-2 rounded-full border border-terracotta/20 bg-terracotta/10 px-2 py-1 text-[8px] font-bold text-terracotta">
                  Terpilih
                </span>
              )}
              <span className="absolute inset-x-3 bottom-3">
                <span className="block truncate text-[11px] font-bold text-white">{village.name}</span>
                <span className="mt-0.5 block truncate text-[9px] text-white/75">{village.area}</span>
              </span>
            </button>
          ))}
        </MotionGrid>
      </section>

      <section className="px-5 pt-5 lg:col-span-4 lg:px-0 lg:pt-0">
        <div className="mb-3 flex min-h-[42px] items-end justify-between">
          <h2 className="font-serif text-[18px] text-forest">Filter berdasarkan layanan</h2>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-full px-3 py-1.5 text-[10px] font-bold text-forest/65 transition-colors hover:bg-forest/5 hover:text-forest"
          >
            Semua
          </button>
        </div>
        <MotionGrid className="grid grid-cols-4 gap-2 lg:auto-rows-[160px] lg:grid-cols-2 lg:gap-3" itemClassName="h-full min-w-0">
          {categories.map(({ label, icon: Icon, filter: value }) => (
            <button
              key={label}
              type="button"
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={`relative flex h-full w-full min-h-[82px] flex-col items-center justify-center gap-2 rounded-md border transition-all duration-300 lg:min-h-0 ${
                filter === value
                  ? "border-terracotta/20 bg-terracotta/10 text-terracotta shadow-sm"
                  : "glass-card border-white/80 text-forest hover:-translate-y-0.5 hover:shadow-soft"
              }`}
            >
              {filter === value && (
                <motion.span layoutId="home-category-filter" className="absolute inset-0 rounded-md border border-terracotta/20 bg-terracotta/10" transition={{ type: "spring", stiffness: 360, damping: 30 }} />
              )}
              <Icon className="relative z-10" size={19} strokeWidth={1.7} />
              <span className="relative z-10 text-[9px] font-bold lg:text-xs">{label}</span>
            </button>
          ))}
        </MotionGrid>
      </section>

      <ScrollReveal id="catalog" className="scroll-mt-6 px-5 pt-6 lg:col-span-12 lg:px-0 lg:pt-0">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-forest">
              Katalog demo
            </p>
            <h2 className="mt-1 font-serif text-[20px] leading-none text-forest">
              {selectedVillage ? `Tempat di ${VILLAGES.find((village) => village.id === selectedVillage)?.name}` : "Tempat untuk dijelajahi"}
            </h2>
          </div>
          <Link href="/chat" className="text-[9px] font-bold text-forest/65">
            Buka panduan
          </Link>
        </div>

        {list.length === 0 ? (
          <div className="glass-card rounded-md p-5 text-sm text-ink/60">
            Belum ada hasil. Coba kata kunci lain atau tanya AI.
          </div>
        ) : (
          <MotionGrid
            className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4"
            itemClassName="h-full min-w-0"
          >
            {list.map((place) => (
              <Link
                key={place.id}
                href={`/place/${place.id}`}
                className="glass-card group block h-full overflow-hidden rounded-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-terracotta/50 hover:shadow-lg"
              >
                <div className="relative h-[128px] overflow-hidden lg:h-48">
                  <motion.img
                    layoutId={`place-image-${place.id}`}
                    src={place.img}
                    alt={place.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    transition={{ layout: { type: "spring", stiffness: 300, damping: 30 } }}
                  />
                  <span className="absolute right-2 top-2 rounded-full bg-ivory/90 px-2 py-1 text-[8px] font-bold text-forest shadow-sm">
                    DEMO
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-ink/40">
                    {place.cat}
                  </p>
                  <h3 className="mt-1 min-h-9 font-serif text-[15px] leading-[1.12] text-forest lg:text-lg">
                    {place.name}
                  </h3>
                  <p className="mt-1 truncate text-[9px] text-ink/45">
                    {VILLAGES.find((village) => village.id === place.villageId)?.name || place.area}
                  </p>
                  <p className="mt-1 text-[10px] font-bold text-forest lg:text-xs">{place.price}</p>
                </div>
              </Link>
            ))}
          </MotionGrid>
        )}
      </ScrollReveal>
      </div>
    </main>
  );
}
