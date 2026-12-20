"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Calendar, ArrowRight, User } from "lucide-react";
import { desaData } from "@/data/desa";

type KategoriBerita =
  | "Semua"
  | "Pengumuman"
  | "Kegiatan"
  | "Pembangunan"
  | "Pelayanan";

const kategoriList: KategoriBerita[] = [
  "Semua",
  "Pengumuman",
  "Kegiatan",
  "Pembangunan",
  "Pelayanan",
];

export default function BeritaPage() {
  const [query, setQuery] = useState("");
  const [selectedKategori, setSelectedKategori] =
    useState<KategoriBerita>("Semua");

  const filteredBerita = desaData.berita.filter((item) => {
    const matchKategori =
      selectedKategori === "Semua" || item.kategori === selectedKategori;
    const q = query.trim().toLowerCase();
    if (!q) return matchKategori;
    return (
      matchKategori &&
      (item.judul.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q) ||
        item.ringkasan.toLowerCase().includes(q))
    );
  });

  return (
    <div className="pb-20">
      {/* Header & Pencarian */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Informasi Publik
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Berita &amp; Pengumuman Desa
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Kabar terbaru mengenai kegiatan pemerintahan, pembangunan, dan
              pengumuman resmi bagi warga {desaData.identitas.namaLengkap}.
            </p>
          </div>

          <div className="w-full md:w-80">
            <label htmlFor="cari-berita" className="sr-only">
              Cari berita atau pengumuman
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="cari-berita"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari berita atau pengumuman..."
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>
        </div>

        {/* Filter Kategori */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {kategoriList.map((kategori) => {
            const active = selectedKategori === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() => setSelectedKategori(kategori)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {kategori}
              </button>
            );
          })}
        </div>
      </section>

      {/* Daftar Artikel */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {filteredBerita.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-12 text-center">
            <p className="text-base font-semibold text-slate-800">
              Tidak ada berita yang sesuai dengan pencarian Anda.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Coba gunakan kata kunci lain atau hapus filter pencarian.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedKategori("Semua");
              }}
              className="mt-4 inline-flex items-center rounded-full bg-blue-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredBerita.map((berita) => (
              <Link
                key={berita.slug}
                href={`/berita/${berita.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                      {berita.kategori}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {berita.tanggal}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                    {berita.judul}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {berita.ringkasan}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    {berita.penulis}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                    <span>Baca Artikel</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
