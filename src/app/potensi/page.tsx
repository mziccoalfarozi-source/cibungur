"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Box, MapPin, MessageCircle, Tag } from "lucide-react";
import { desaData, PotensiItem } from "@/data/desa";
import { buildWhatsAppUrl } from "@/lib/potensi";

type KategoriFilter = "Semua" | "Wisata" | "UMKM" | "Pertanian";

const kategoriList: KategoriFilter[] = ["Semua", "Wisata", "UMKM", "Pertanian"];

export default function PotensiPage() {
  const [selectedKategori, setSelectedKategori] =
    useState<KategoriFilter>("Semua");

  const filteredPotensi: PotensiItem[] =
    selectedKategori === "Semua"
      ? desaData.potensi
      : desaData.potensi.filter((item) => item.kategori === selectedKategori);

  return (
    <div className="pb-20">
      {/* Header Halaman */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Ekonomi &amp; Pariwisata Lokal
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Potensi &amp; UMKM {desaData.identitas.namaLengkap}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Temukan beragam destinasi wisata, produk unggulan UMKM, serta hasil
            pertanian berkualitas dari warga {desaData.identitas.namaLengkap}.
            Klik produk UMKM untuk membuka halaman produk lengkap dengan foto
            atau model 3D serta nomor WhatsApp pemilik usaha.
          </p>
        </div>

        {/* Filter Kategori Interaktif */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {kategoriList.map((kategori) => {
            const active = selectedKategori === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() => setSelectedKategori(kategori)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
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

      {/* Grid Katalog */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPotensi.map((item) => {
            const waUrl = buildWhatsAppUrl(item);
            const hasDetailPage =
              item.kategori === "UMKM" &&
              Boolean(item.model3d || item.gambar);

            return (
              <div
                key={item.id}
                className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      <Tag className="h-3 w-3" aria-hidden="true" />
                      {item.kategori}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {item.hargaAtauInfo}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-slate-900">
                    {item.nama}
                  </h2>
                  {item.pelakuUsaha !== item.nama && (
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {item.pelakuUsaha}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.deskripsi}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <span>{item.lokasi}</span>
                  </div>

                  {hasDetailPage ? (
                    <Link
                      href={`/potensi/${item.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors after:absolute after:inset-0 hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <Box className="h-4 w-4" aria-hidden="true" />
                      <span>Lihat Produk &amp; WhatsApp</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Hubungi via WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
