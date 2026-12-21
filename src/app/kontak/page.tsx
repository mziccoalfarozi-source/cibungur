"use client";

import { useState, FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { desaData } from "@/data/desa";

type SubmitStatus = "idle" | "sending" | "success" | "error";

export default function KontakPage() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [copied, setCopied] = useState(false);
  const [lastPayload, setLastPayload] = useState("");
  const [nama, setNama] = useState("");
  const [telepon, setTelepon] = useState("");
  const [kategori, setKategori] = useState("Aspirasi Pembangunan");
  const [pesan, setPesan] = useState("");
  const [website, setWebsite] = useState("");

  const subject = `[${kategori}] Aspirasi Warga - ${nama}`;
  const plainBody = `Nama Lengkap: ${nama}\nNomor Telepon / WhatsApp: ${telepon}\nKategori: ${kategori}\n\nIsi Aspirasi / Pengaduan:\n${pesan}`;
  const mailtoHref = `mailto:${desaData.kontak.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    setLastPayload(
      `Kepada: ${desaData.kontak.email}\nSubjek: ${subject}\n\n${plainBody}`,
    );
    setCopied(false);
    setStatus("sending");

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${desaData.kontak.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Nama: nama,
            "Nomor Telepon / WhatsApp": telepon,
            Kategori: kategori,
            "Isi Aspirasi / Pengaduan": pesan,
            _subject: subject,
            _template: "table",
            _captcha: "false",
            _honey: website,
          }),
        },
      );
      const data = await res.json().catch(() => null);
      if (
        !res.ok ||
        data?.success === "false" ||
        data?.success === false
      ) {
        throw new Error(data?.message || "Gagal mengirim aspirasi");
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleCopy = async () => {
    if (!lastPayload) return;
    await navigator.clipboard.writeText(lastPayload);
    setCopied(true);
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-10">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Hubungi Pemerintah Desa
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Kontak &amp; Layanan Aspirasi Warga
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Sampaikan pertanyaan, saran, maupun pengaduan layanan publik secara
            resmi kepada Pemerintah {desaData.identitas.namaLengkap}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Info Kontak & Peta */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
              <h2 className="text-lg font-bold text-slate-900">
                Informasi Kantor Balai Desa
              </h2>

              <ul className="space-y-4 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Alamat</p>
                    <p className="mt-0.5">{desaData.kontak.alamat}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Telepon</p>
                    <p className="mt-0.5">{desaData.kontak.telepon}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">Email Resmi</p>
                    <a
                      href={`mailto:${desaData.kontak.email}`}
                      className="mt-0.5 inline-block text-blue-600 hover:underline"
                    >
                      {desaData.kontak.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">
                      Jam Operasional
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-slate-600">
                      {desaData.kontak.jamOperasional.map((item) => (
                        <li key={item.hari}>
                          <span className="font-medium text-slate-800">
                            {item.hari}:
                          </span>{" "}
                          {item.jam}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>

            {/* Embed Peta Lokasi */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xs">
              <iframe
                title={`Peta Lokasi Kantor ${desaData.identitas.namaLengkap}`}
                src={desaData.kontak.koordinatEmbed}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Kolom Kanan: Formulir Aspirasi / Pengaduan */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-bold text-slate-900">
                Formulir Aspirasi &amp; Pengaduan Warga
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Identitas pelapor akan dijaga kerahasiaannya oleh Pemerintah{" "}
                {desaData.identitas.namaLengkap}.
              </p>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Aspirasi berhasil dikirim.
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-800">
                        Pesan Anda sudah terkirim ke email resmi desa{" "}
                        <span className="font-medium">
                          {desaData.kontak.email}
                        </span>
                        . Terima kasih sudah menyampaikan aspirasi.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Aspirasi belum terkirim.
                      </p>
                      <p className="mt-0.5 text-xs text-red-800">
                        Terjadi kendala saat mengirim ke email desa. Coba
                        kirim ulang, atau kirim manual lewat aplikasi email /
                        salin teks aspirasi di bawah ini ke{" "}
                        <span className="font-medium">
                          {desaData.kontak.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Buka Aplikasi Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100/60"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Teks Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin Teks Aspirasi</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="_honey"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nama"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="nama"
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telepon"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Nomor Telepon / WhatsApp
                    </label>
                    <input
                      id="telepon"
                      type="tel"
                      inputMode="tel"
                      pattern="[0-9+\-\s]{8,15}"
                      required
                      value={telepon}
                      onChange={(e) => setTelepon(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kategori"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Kategori Laporan
                  </label>
                  <select
                    id="kategori"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="Aspirasi Pembangunan">
                      Aspirasi Pembangunan
                    </option>
                    <option value="Pelayanan Administrasi">
                      Pelayanan Administrasi
                    </option>
                    <option value="Infrastruktur & Lingkungan">
                      Infrastruktur &amp; Lingkungan
                    </option>
                    <option value="Pertanyaan Umum">Pertanyaan Umum</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pesan"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                  >
                    Isi Aspirasi / Pengaduan
                  </label>
                  <textarea
                    id="pesan"
                    rows={5}
                    required
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    placeholder="Tuliskan detail aspirasi, saran, atau pengaduan Anda secara jelas..."
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {status === "sending" ? "Mengirim..." : "Kirim Aspirasi"}
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
