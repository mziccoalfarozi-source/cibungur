import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";
import { desaData } from "@/data/desa";

interface BeritaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return desaData.berita.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: BeritaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const berita = desaData.berita.find((item) => item.slug === slug);

  if (!berita) {
    return { title: "Berita Tidak Ditemukan" };
  }

  return {
    title: berita.judul,
    description: berita.ringkasan,
  };
}

async function BeritaDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const berita = desaData.berita.find((item) => item.slug === slug);

  if (!berita) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-4">
      <Link
        href="/berita"
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Kembali ke Daftar Berita</span>
      </Link>

      <header className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
            <Tag className="h-3 w-3" aria-hidden="true" />
            {berita.kategori}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {berita.tanggal}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            {berita.penulis}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-tight">
          {berita.judul}
        </h1>

        <p className="text-base font-medium leading-relaxed text-slate-600 border-l-4 border-blue-600 pl-4 py-1">
          {berita.ringkasan}
        </p>
      </header>

      <div className="mt-8 border-t border-slate-200 pt-8 space-y-5 text-base leading-relaxed text-slate-700">
        {berita.konten.map((paragraf, index) => (
          <p key={index}>{paragraf}</p>
        ))}
      </div>
    </article>
  );
}

export default function BeritaDetailPage({ params }: BeritaDetailPageProps) {
  return (
    <div className="pb-20">
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-4">
            <div className="h-8 w-44 rounded-full bg-slate-100 animate-pulse" />
            <div className="mt-8 space-y-4">
              <div className="h-5 w-64 rounded bg-slate-100 animate-pulse" />
              <div className="h-10 w-full rounded bg-slate-100 animate-pulse" />
              <div className="h-20 w-full rounded bg-slate-100 animate-pulse" />
            </div>
          </div>
        }
      >
        <BeritaDetailContent params={params} />
      </Suspense>
    </div>
  );
}
