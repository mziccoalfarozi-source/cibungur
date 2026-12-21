"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Clock,
  CheckCircle2,
  FileCheck,
  Info,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { desaData } from "@/data/desa";
import { formatWhatsAppNumber } from "@/lib/potensi";

const waNumber = formatWhatsAppNumber(desaData.kontak.whatsapp);

function buildLayananWaUrl(namaLayanan: string) {
  const text = `Halo Petugas Desa ${desaData.identitas.nama}, saya ingin mengajukan layanan "${namaLayanan}". Mohon informasi persyaratan dan prosedurnya.`;
  return `https://wa.me/${desaData.kontak.whatsapp}?text=${encodeURIComponent(text)}`;
}

export default function LayananPage() {
  const [openId, setOpenId] = useState<string | null>(
    desaData.layanan[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="pb-20">
      {/* Header Halaman */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-4 pb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          Pelayanan Publik
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Panduan &amp; Persyaratan Administrasi Warga
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Informasi resmi mengenai persyaratan berkas, estimasi waktu, dan alur
          pengurusan surat menyurat di Kantor Balai{" "}
          {desaData.identitas.namaLengkap}.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-sm text-slate-700">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
            aria-hidden="true"
          />
          <p>
            Seluruh layanan administrasi kependudukan di tingkat desa{" "}
            <span className="font-semibold text-slate-900">
              tidak dipungut biaya (Gratis)
            </span>
            . Pastikan Anda membawa dokumen asli atau fotokopi yang jelas saat
            mengunjungi loket pelayanan.
          </p>
        </div>
      </section>

      {/* Accordion Layanan */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {desaData.layanan.map((layanan) => {
            const isOpen = openId === layanan.id;
            return (
              <div
                key={layanan.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(layanan.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50/80"
                >
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                      {layanan.nama}
                    </h2>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Clock
                          className="h-3.5 w-3.5 text-blue-600"
                          aria-hidden="true"
                        />
                        Estimasi: {layanan.estimasiWaktu}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-blue-700">
                        <FileCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Biaya: {layanan.biaya}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/40 px-6 py-6 space-y-6">
                    <p className="text-sm leading-relaxed text-slate-600">
                      {layanan.deskripsi}
                    </p>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {/* Persyaratan */}
                      <div className="rounded-xl border border-slate-200 bg-white p-5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                          Persyaratan Berkas
                        </h3>
                        <ul className="space-y-2.5">
                          {layanan.persyaratan.map((syarat, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-slate-600"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                                aria-hidden="true"
                              />
                              <span>{syarat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Prosedur */}
                      <div className="rounded-xl border border-slate-200 bg-white p-5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                          Alur Pelayanan
                        </h3>
                        <ol className="space-y-2.5">
                          {layanan.prosedur.map((langkah, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm text-slate-600"
                            >
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                                {idx + 1}
                              </span>
                              <span>{langkah}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <a
                        href={buildLayananWaUrl(layanan.nama)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        <span>Ajukan Layanan Ini</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Kontak Pengajuan via WhatsApp */}
        <div
          id="pengajuan-whatsapp"
          className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold text-slate-900">
                Pengajuan Layanan via WhatsApp
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Klik tombol <span className="font-semibold text-slate-900">Ajukan Layanan Ini</span>{" "}
                pada layanan yang diinginkan, atau hubungi nomor WhatsApp
                petugas desa. Harap membawa berkas asli/fotokopi saat
                pengambilan surat di Balai Desa.
              </p>
            </div>
            <a
              href={buildLayananWaUrl("administrasi kependudukan")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{waNumber}</span>
            </a>
          </div>
        </div>

        {/* CTA Bantuan */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Membutuhkan informasi layanan lainnya?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Hubungi petugas pelayanan kami atau datang langsung ke Balai Desa
              pada jam operasional.
            </p>
          </div>
          <Link
            href="/kontak"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            <span>Hubungi Kami</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
