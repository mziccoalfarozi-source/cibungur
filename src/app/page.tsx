import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Box,
  Users,
  Map,
  Building2,
  Store,
  Calendar,
  MapPin,
  Landmark,
  FileText,
} from "lucide-react";
import { desaData } from "@/data/desa";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedCard from "@/components/AnimatedCard";
import PetaCibungur3D from "@/components/PetaCibungur3D";
import IntroCibungur from "@/components/IntroCibungur";

const statIcons = [Users, Map, Building2, Store];

export default function HomePage() {
  const potensiUnggulan = desaData.potensi.slice(0, 3);
  const beritaTerbaru = desaData.berita.slice(0, 3);

  return (
    <>
      <IntroCibungur />
      <div className="pb-20">
        {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Portal Resmi Pemerintah {desaData.identitas.namaLengkap}
              </span>
            </div>

            <AnimatedHeading
              as="h1"
              text={`Mewujudkan ${desaData.identitas.namaLengkap} yang Mandiri, Transparan, dan Melayani`}
              className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl leading-[1.08]"
            />

            <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              {desaData.identitas.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Profil Desa</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <FileText className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Layanan Warga</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PetaCibungur3D waitForIntro />
          </div>
        </div>
      </section>

      {/* Statistik Desa */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Data Wilayah
              </p>
              <AnimatedHeading
                as="h2"
                text="Statistik Ringkas Desa"
                className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
              />
            </div>
            <p className="text-sm text-slate-500">
              Data administratif terkini {desaData.identitas.namaLengkap}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {desaData.statistik.map((item, idx) => {
              const Icon = statIcons[idx % statIcons.length];
              return (
                <AnimatedCard
                  key={item.id}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {item.label}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                      {item.value}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {item.unit}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sambutan Kepala Desa */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12 shadow-xs">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 flex flex-col items-center">
                <div className="aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
                  {desaData.sambutan.foto ? (
                    <img
                      src={desaData.sambutan.foto}
                      alt={desaData.sambutan.namaKepalaDesa}
                      className="mb-4 h-20 w-20 rounded-full border border-slate-200 object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold text-white mb-4">
                      {desaData.sambutan.inisial}
                    </div>
                  )}
                  <p className="text-sm font-bold text-slate-900">
                    {desaData.sambutan.namaKepalaDesa}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {desaData.sambutan.jabatan}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  Sambutan Kepala Desa
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  &ldquo;{desaData.sambutan.kutipan}&rdquo;
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {desaData.sambutan.isi.map((paragraf, index) => (
                    <p key={index}>{paragraf}</p>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">
                    {desaData.sambutan.namaKepalaDesa}
                  </p>
                  <p className="text-xs text-slate-500">
                    {desaData.sambutan.jabatan} &middot;{" "}
                    {desaData.sambutan.periode}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Potensi Unggulan */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Ekonomi &amp; UMKM
              </p>
              <AnimatedHeading
                as="h2"
                text="UMKM Unggulan Desa"
                className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
              />
            </div>
            <Link
              href="/potensi"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>Lihat Semua UMKM</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {potensiUnggulan.map((item, idx) => (
              <AnimatedCard
                key={item.id}
                delay={idx * 0.07}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-sm"
              >
                {item.kategori === "UMKM" &&
                  (item.model3d || item.gambar) && (
                    <Link
                      href={`/potensi/${item.id}`}
                      aria-label={`Lihat produk dan WhatsApp ${item.nama}`}
                      className="absolute inset-0 z-10 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    />
                  )}
                {item.gambar && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-gradient-to-br from-blue-50 via-white to-slate-50">
                    <Image
                      src={item.gambar}
                      alt={`Foto produk ${item.nama}`}
                      fill
                      sizes="(min-width: 768px) 360px, 100vw"
                      className="object-contain p-5 drop-shadow-[0_14px_22px_rgba(15,23,42,0.14)] transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {item.model3d && (
                      <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-[11px] font-bold text-blue-700 shadow-xs backdrop-blur">
                        <Box className="h-3 w-3" aria-hidden="true" />
                        Foto + 3D
                      </span>
                    )}
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {item.kategori}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                      {item.nama}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.deskripsi}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                        {item.lokasi}
                      </span>
                      <span className="font-semibold text-slate-800">
                        {item.hargaAtauInfo}
                      </span>
                    </div>
                    {item.kategori === "UMKM" &&
                      (item.model3d || item.gambar) && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                          <Box className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Lihat Produk &amp; WhatsApp</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Kabar Terkini
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                Berita &amp; Pengumuman Terbaru
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>Semua Berita</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {beritaTerbaru.map((berita, idx) => (
              <AnimatedCard key={berita.slug} delay={idx * 0.07}>
                <Link
                  href={`/berita/${berita.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm"
                >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
                      {berita.kategori}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {berita.tanggal}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {berita.judul}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {berita.ringkasan}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
