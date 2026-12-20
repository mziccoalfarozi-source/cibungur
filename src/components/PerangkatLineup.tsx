"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, ChevronLeft, ChevronRight, X } from "lucide-react";
import { desaData, PerangkatDesa } from "@/data/desa";

type BarisanPerangkat = PerangkatDesa & { src: string };

const barisanData: BarisanPerangkat[] = [
  {
    ...desaData.profil.perangkatDesa[0],
    src: "/images/perangkat-nobg/kades-cecep.png",
  },
  {
    ...desaData.profil.perangkatDesa[1],
    src: "/images/perangkat-nobg/media_1796954850430_b0a5a404.png",
  },
  {
    ...desaData.profil.perangkatDesa[2],
    src: "/images/perangkat-nobg/media_1796954850467_71e4e4b0.png",
  },
  {
    ...desaData.profil.perangkatDesa[3],
    src: "/images/perangkat-nobg/media_1796954850450_2d6a6cef.png",
  },
  {
    ...desaData.profil.perangkatDesa[4],
    src: "/images/perangkat-nobg/satria-banyu-pamungkas.png",
  },
  {
    ...desaData.profil.perangkatDesa[5],
    src: "/images/perangkat-nobg/media_1796954850442_e6f36552.png",
  },
  {
    ...desaData.profil.perangkatDesa[6],
    src: "/images/perangkat-nobg/media_1796954850448_182c80f5.png",
  },
  {
    ...desaData.profil.perangkatDesa[7],
    src: "/images/perangkat-nobg/media_1796954850429_75afe9ee.png",
  },
  {
    ...desaData.profil.perangkatDesa[8],
    src: "/images/perangkat-nobg/media_1796954850499_f6d8504b.png",
  },
  {
    ...desaData.profil.perangkatDesa[9],
    src: "/images/perangkat-nobg/media_1796954850432_e5b4a02a.png",
  },
  {
    ...desaData.profil.perangkatDesa[10],
    src: "/images/perangkat-nobg/media_1796954850383_05466739.png",
  },
  {
    ...desaData.profil.perangkatDesa[11],
    src: "/images/perangkat-nobg/media_1796954850428_d1d017af.png",
  },
  {
    ...desaData.profil.perangkatDesa[12],
    src: "/images/perangkat-nobg/media_1796954850524_d6295489.png",
  },
  {
    ...desaData.profil.perangkatDesa[13],
    src: "/images/perangkat-nobg/media_1796954850406_f09e0323.png",
  },
  {
    ...desaData.profil.perangkatDesa[14],
    src: "/images/perangkat-nobg/media_1796954850401_1f57065e.png",
  },
];

export default function PerangkatLineup() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<BarisanPerangkat | null>(
    null,
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollerRef = useRef<HTMLDivElement>(null);

  const updateScrollState = useCallback(() => {
    const node = scrollerRef.current;
    if (!node) return;
    const maxScrollLeft = node.scrollWidth - node.clientWidth;
    setCanScrollPrev(node.scrollLeft > 4);
    setCanScrollNext(node.scrollLeft < maxScrollLeft - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const node = scrollerRef.current;
    if (!node) return;

    const observer = new ResizeObserver(updateScrollState);
    observer.observe(node);
    window.addEventListener("resize", updateScrollState);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollLineup = (direction: -1 | 1) => {
    const node = scrollerRef.current;
    if (!node) return;
    const amount = Math.max(node.clientWidth * 0.7, 260);
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  const handleSelect = (person: BarisanPerangkat) => {
    setSelectedPerson((prev) => (prev?.id === person.id ? null : person));
  };

  const isColored = (id: string) =>
    hoveredId === id || selectedPerson?.id === id;

  return (
    <div>
      {/* Barisan Foto Tumpang Tindih, Satu Ukuran & Proporsional */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 pt-4 shadow-sm">
        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          role="region"
          aria-label="Barisan perangkat desa"
          className="snap-x snap-mandatory scroll-pl-4 overflow-x-auto overflow-y-hidden px-4 pt-6 pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max items-end">
            {barisanData.map((person, idx) => (
              <button
                key={person.id}
                type="button"
                onClick={() => handleSelect(person)}
                onMouseEnter={() => setHoveredId(person.id)}
                onMouseLeave={() => setHoveredId(null)}
                onContextMenu={(event) => event.preventDefault()}
                aria-label={`${person.nama} — ${person.jabatan}`}
                aria-expanded={selectedPerson?.id === person.id}
                title={`${person.nama} — ${person.jabatan}`}
                style={{
                  zIndex: isColored(person.id)
                    ? 40
                    : barisanData.length - idx,
                }}
                className={`group relative h-40 w-28 shrink-0 origin-bottom snap-start select-none touch-manipulation rounded-t-2xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 sm:h-48 sm:w-36 ${
                  isColored(person.id) ? "-translate-y-2 scale-110" : ""
                } ${idx === 0 ? "ml-0" : "-ml-4 sm:-ml-8"}`}
              >
                <img
                  src={person.src}
                  alt={person.nama}
                  draggable={false}
                  className={`h-full w-full object-cover object-top drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] transition-all duration-300 ${
                    isColored(person.id) ? "grayscale-0" : "grayscale"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-0.5 bg-gradient-to-t from-slate-950 via-slate-950/85 to-transparent px-1.5 pb-2 pt-8 text-center transition-all duration-300 ${
                    isColored(person.id)
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <span className="text-[10px] font-bold leading-tight text-white">
                    {person.nama}
                  </span>
                  <span className="text-[9px] font-medium leading-tight text-blue-200">
                    {person.jabatan}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Edge fades */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-slate-900 via-slate-900/75 to-transparent transition-opacity duration-300 sm:w-16 ${
            canScrollPrev ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-slate-900 via-slate-900/75 to-transparent transition-opacity duration-300 sm:w-16 ${
            canScrollNext ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panah navigasi */}
        <button
          type="button"
          onClick={() => scrollLineup(-1)}
          disabled={!canScrollPrev}
          aria-label="Lihat perangkat sebelumnya"
          className={`absolute left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-white shadow-lg backdrop-blur-md transition-all hover:border-blue-400/60 hover:bg-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:flex ${
            canScrollPrev ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollLineup(1)}
          disabled={!canScrollNext}
          aria-label="Lihat perangkat berikutnya"
          className={`absolute right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-white shadow-lg backdrop-blur-md transition-all hover:border-blue-400/60 hover:bg-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:flex ${
            canScrollNext ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-slate-500">
        Geser barisan atau gunakan tombol panah untuk melihat perangkat lainnya.
        Arahkan kursor ke foto untuk melihat warna, lalu klik untuk membuka
        detail. Di HP: geser lalu ketuk foto untuk membuka detail.
      </p>

      {/* Tab Detail Perangkat Desa */}
      <AnimatePresence initial={false}>
        {selectedPerson && (
          <motion.div
            key="perangkat-detail"
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 16 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{
              height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              marginTop: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.28, ease: "easeOut" },
            }}
            className="overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedPerson.id}
                role="region"
                aria-label={`Detail ${selectedPerson.nama}`}
                initial={{ opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                  <div className="flex h-64 w-52 shrink-0 items-end justify-center overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 to-slate-50 sm:h-72 sm:w-56">
                    <img
                      src={selectedPerson.src}
                      alt={selectedPerson.nama}
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>

                  <div className="flex-1 space-y-2 text-center sm:text-left">
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-full">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          <BadgeCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {selectedPerson.jabatan}
                        </span>
                        <h3 className="mt-3 text-xl font-extrabold text-slate-900 sm:text-2xl">
                          {selectedPerson.nama}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPerson(null)}
                        aria-label="Tutup detail perangkat desa"
                        className="rounded-full border border-slate-200 p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {selectedPerson.nip && (
                      <p className="text-sm font-medium text-slate-600">
                        NIPD:{" "}
                        <span className="font-mono">{selectedPerson.nip}</span>
                      </p>
                    )}

                    {selectedPerson.tugas && (
                      <div className="border-t border-slate-100 pt-3 text-left">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                          Tugas &amp; Peran
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {selectedPerson.tugas}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
