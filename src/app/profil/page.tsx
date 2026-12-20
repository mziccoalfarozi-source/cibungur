import type { Metadata } from "next";
import { Compass, Users, MapPin, Eye, Target } from "lucide-react";
import { desaData } from "@/data/desa";
import PerangkatLineup from "@/components/PerangkatLineup";

export const metadata: Metadata = {
  title: "Profil Desa",
  description: `Sejarah, Visi Misi, Struktur Organisasi, dan Peta Wilayah ${desaData.identitas.namaLengkap}.`,
};

export default function ProfilPage() {
  const statistikUtama = [
    { label: "Berdiri", value: desaData.profil.sejarahMilestones[0].tahun },
    {
      label: "Luas Wilayah",
      value: desaData.statistik[1].value,
      unit: desaData.statistik[1].unit,
    },
    {
      label: "Penduduk",
      value: desaData.statistik[0].value,
      unit: desaData.statistik[0].unit,
    },
    {
      label: "Dusun / RW / RT",
      value: desaData.statistik[2].value,
    },
  ];

  return (
    <div className="pb-20">
      {/* Header Halaman */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Tentang Kami
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Profil {desaData.identitas.namaLengkap}
            </h1>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 sm:gap-x-0 lg:max-w-xl">
            {statistikUtama.map((stat, idx) => (
              <div
                key={stat.label}
                className={
                  idx > 0
                    ? "sm:border-l sm:border-slate-200 sm:pl-5"
                    : ""
                }
              >
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
                  {stat.value}
                  {stat.unit ? (
                    <span className="ml-1 text-xs font-semibold text-slate-500">
                      {stat.unit}
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sejarah Singkat */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:gap-10">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Sejarah Singkat
                </h2>
              </div>
              <div className="space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {desaData.profil.sejarah.map((paragraf, idx) => (
                  <p key={idx}>{paragraf}</p>
                ))}
              </div>
            </div>

            <ol className="relative space-y-6 rounded-2xl border border-slate-100 bg-slate-50/70 p-5 sm:p-6">
              <span
                aria-hidden="true"
                className="absolute bottom-6 left-[calc(1.25rem+5px)] top-6 w-px bg-slate-200 sm:left-[calc(1.5rem+5px)]"
              />
              {desaData.profil.sejarahMilestones.map((milestone) => (
                <li key={milestone.tahun} className="relative flex gap-4">
                  <span
                    aria-hidden="true"
                    className="relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-600 ring-4 ring-blue-100"
                  />
                  <div>
                    <p className="text-sm font-extrabold tracking-tight text-blue-600">
                      {milestone.tahun}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {milestone.judul}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {milestone.deskripsi}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Visi dan Misi */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_4fr]">
          {/* Visi Desa */}
          <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-gradient-to-br from-[#2f6ff0] via-[#2866eb] to-[#1d4fd7] p-6 text-white shadow-[0_18px_45px_rgba(37,99,235,0.18)] sm:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -top-8 select-none font-serif text-[180px] leading-none text-white/10"
            >
              &ldquo;
            </span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_60%)]"
            />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur-sm">
                <Eye className="h-4 w-4" aria-hidden="true" />
                Visi Desa
              </span>
            </div>

            <div className="relative z-10 flex flex-1 items-center py-8">
              <blockquote className="text-2xl font-extrabold leading-[1.25] tracking-tight xl:text-[27px]">
                &ldquo;{desaData.profil.visi}&rdquo;
              </blockquote>
            </div>

            <div className="relative z-10 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/85">
              {desaData.identitas.namaLengkap}
              <br />
              {desaData.identitas.kabupaten}
            </div>
          </div>

          {/* Misi Desa */}
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Misi Pembangunan Desa
              </h2>
            </div>
            <ol className="divide-y divide-slate-100">
              {desaData.profil.misi.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 py-4 first:pt-1 last:pb-1"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-0.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi / Perangkat Desa */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
            Perangkat Desa
          </h2>
        </div>

        {/* Barisan Foto Perangkat Desa (Overlapping Lineup) */}
        <PerangkatLineup />
      </section>

      {/* Peta Wilayah (Highlight tanpa teks penjelasan panjang) */}
      <section
        id="peta-wilayah"
        className="mx-auto max-w-6xl scroll-mt-28 px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
              Peta Wilayah &amp; Batas Daerah
            </h2>
          </div>
          <span className="hidden sm:inline-block rounded-full bg-slate-100 px-3.5 py-1 text-xs font-medium text-slate-600">
            {desaData.identitas.kecamatan}, {desaData.identitas.kabupaten}
          </span>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xs">
          <iframe
            title={`Peta Wilayah ${desaData.identitas.namaLengkap}`}
            src={desaData.kontak.koordinatEmbed}
            className="h-80 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
