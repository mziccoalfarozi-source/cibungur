import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Box,
  MapPin,
  MessageCircle,
  Tag,
} from "lucide-react";
import AnimatedCard from "@/components/AnimatedCard";
import ProdukMediaViewer from "@/components/ProdukMediaViewer";
import { desaData } from "@/data/desa";
import {
  buildWhatsAppUrl,
  formatWhatsAppNumber,
  getUmkmById,
  getUmkmList,
} from "@/lib/potensi";

interface UmkmDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getUmkmList().map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: UmkmDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getUmkmById(id);

  if (!item) {
    return { title: "UMKM Tidak Ditemukan" };
  }

  return {
    title: `${item.nama} | UMKM ${desaData.identitas.namaLengkap}`,
    description: item.deskripsi,
  };
}

function UmkmDetailSkeleton() {
  return (
    <div className="pb-20" aria-hidden="true">
      <section className="mx-auto max-w-6xl px-4 pt-4 pb-8 sm:px-6 lg:px-8">
        <div className="h-5 w-52 animate-pulse rounded-full bg-slate-100" />
        <div className="mt-6 max-w-3xl">
          <div className="h-3 w-40 animate-pulse rounded-full bg-blue-50" />
          <div className="mt-3 h-9 w-72 max-w-full animate-pulse rounded-xl bg-slate-100" />
          <div className="mt-3 h-4 w-full max-w-xl animate-pulse rounded-full bg-slate-100" />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:p-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:p-8">
          <div className="aspect-square w-full animate-pulse rounded-2xl bg-slate-100" />
          <div className="flex flex-col gap-4">
            <div className="h-6 w-40 animate-pulse rounded-full bg-slate-100" />
            <div className="h-8 w-56 max-w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-100" />
            <div className="h-4 w-4/5 animate-pulse rounded-full bg-slate-100" />
            <div className="h-32 w-full animate-pulse rounded-2xl bg-blue-50" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function UmkmDetailPage(props: UmkmDetailPageProps) {
  return (
    <Suspense fallback={<UmkmDetailSkeleton />}>
      <UmkmDetail params={props.params} />
    </Suspense>
  );
}

async function UmkmDetail({ params }: UmkmDetailPageProps) {
  const { id } = await params;
  const item = getUmkmById(id);

  if (!item || (!item.model3d && !item.gambar)) {
    notFound();
  }

  const waUrl = buildWhatsAppUrl(item);
  const waNumber = formatWhatsAppNumber(item.whatsapp);
  const otherUmkm = getUmkmList().filter((umkm) => umkm.id !== item.id);
  const mediaLabel =
    item.gambar && item.model3d
      ? "foto atau 3D"
      : item.gambar
        ? "foto"
        : "3D";

  return (
    <div className="pb-20">
      {/* Header Halaman */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <Link
          href="/potensi"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Potensi &amp; UMKM</span>
        </Link>

        <div className="mt-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            UMKM {desaData.identitas.namaLengkap}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {item.nama}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Lihat produk {item.nama} dalam tampilan {mediaLabel}, lalu hubungi
            langsung pemiliknya lewat WhatsApp.
          </p>
        </div>
      </section>

      {/* Produk (foto/3D) + Kontak */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedCard className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] sm:p-6 lg:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
            <ProdukMediaViewer
              key={item.id}
              src={item.model3d}
              gambar={item.gambar}
              alt={item.nama}
            />

            <div className="flex flex-col gap-5 px-1 pb-1 lg:pr-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  <Tag className="h-3 w-3" aria-hidden="true" />
                  {item.kategori}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {item.hargaAtauInfo}
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {item.nama}
                </h2>
                {item.pelakuUsaha !== item.nama && (
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {item.pelakuUsaha}
                  </p>
                )}
              </div>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.deskripsi}
              </p>

              <dl className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Lokasi
                  </dt>
                  <dd className="mt-1 flex items-start gap-1.5 font-medium text-slate-700">
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    <span>{item.lokasi}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Harga
                  </dt>
                  <dd className="mt-1 font-medium text-slate-700">
                    {item.hargaAtauInfo}
                  </dd>
                </div>
              </dl>

              <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  Nomor WhatsApp
                </p>
                <p className="mt-1 flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900">
                  <MessageCircle
                    className="h-5 w-5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{waNumber}</span>
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  Klik tombol di bawah untuk terhubung langsung dengan pemilik
                  usaha melalui WhatsApp.
                </p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </section>

      {/* UMKM Lainnya */}
      {otherUmkm.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Produk Lainnya
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                UMKM Lain di {desaData.identitas.namaLengkap}
              </h2>
            </div>
            <Link
              href="/potensi"
              className="hidden items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:inline-flex"
            >
              <span>Semua Potensi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {otherUmkm.map((other) => (
              <Link
                key={other.id}
                href={`/potensi/${other.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    <Box className="h-3 w-3" aria-hidden="true" />
                    {other.kategori}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                    {other.nama}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                    {other.deskripsi}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                  <span>Lihat Foto/3D &amp; WhatsApp</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
