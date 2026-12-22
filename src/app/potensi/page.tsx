"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Box, MapPin, MessageCircle, Tag } from "lucide-react";
import { desaData } from "@/data/desa";
import { buildWhatsAppUrl } from "@/lib/potensi";

export default function PotensiPage() {
  return (
    <div className="pb-20">
      {/* Header Halaman */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            UMKM Lokal
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            UMKM {desaData.identitas.namaLengkap}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Temukan produk unggulan UMKM dari warga {desaData.identitas.namaLengkap}.
            Klik produk untuk membuka halaman produk lengkap dengan foto atau
            model 3D serta nomor WhatsApp pemilik usaha.
          </p>
        </div>
      </section>

      {/* Grid Katalog */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {desaData.potensi.map((item) => {
            const waUrl = buildWhatsAppUrl(item);
            const hasDetailPage =
              item.kategori === "UMKM" &&
              Boolean(item.model3d || item.gambar);

            return (
              <div
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-sm"
              >
                {item.gambar && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-gradient-to-br from-blue-50 via-white to-slate-50">
                    <Image
                      src={item.gambar}
                      alt={`Foto produk ${item.nama}`}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                      className="object-contain p-5 drop-shadow-[0_14px_22px_rgba(15,23,42,0.14)] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[11px] font-bold text-blue-700 shadow-xs backdrop-blur">
                      <Box className="h-3 w-3" aria-hidden="true" />
                      {item.model3d ? "Foto + 3D" : "Foto"}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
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
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
