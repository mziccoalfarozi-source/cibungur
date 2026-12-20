"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Box, MapPin, Rotate3d } from "lucide-react";
import { whenIntroFinishes } from "@/lib/introState";

const PetaCibungur3DScene = dynamic(
  () => import("./PetaCibungur3DScene"),
  {
    ssr: false,
    loading: () => <SceneSkeleton />,
  },
);

function SceneSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="relative flex flex-col items-center gap-3">
        <div className="h-24 w-36 animate-pulse rounded-[40%] bg-blue-200/60 blur-[1px]" />
        <span className="text-xs font-medium text-slate-400">
          Memuat peta 3D…
        </span>
      </div>
    </div>
  );
}

interface PetaCibungur3DProps {
  /** Delay booting the WebGL scene until the home intro starts closing. */
  waitForIntro?: boolean;
}

export default function PetaCibungur3D({
  waitForIntro = false,
}: PetaCibungur3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [failed, setFailed] = useState(false);
  const handleError = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let cancelled = false;
    let frame = 0;
    let observer: IntersectionObserver | null = null;

    const startObserving = () => {
      if (cancelled) return;
      if (typeof IntersectionObserver === "undefined") {
        frame = requestAnimationFrame(() => setShouldLoad(true));
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldLoad(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "200px" },
      );
      observer.observe(node);
    };

    if (waitForIntro) {
      // Wait for the home intro to start closing so two WebGL scenes don't
      // boot at the same time.
      const unsubscribe = whenIntroFinishes(startObserving);
      return () => {
        cancelled = true;
        unsubscribe();
        cancelAnimationFrame(frame);
        observer?.disconnect();
      };
    }

    startObserving();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [waitForIntro]);

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-gradient-to-br from-blue-50 via-white to-slate-50 shadow-[0_18px_45px_rgba(37,99,235,0.10)]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(40,102,235,0.16),transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      {/* Contact shadow under the 3D slab */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-10 w-[54%] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-blue-900/15 blur-2xl"
      />

      {/* Canvas area */}
      <div
        ref={containerRef}
        className="relative h-[340px] w-full sm:h-[400px] lg:h-[430px]"
      >
        {failed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <Image
              src="/images/logo-tasikmalaya.jpg"
              alt="Lambang Kabupaten Tasikmalaya"
              width={64}
              height={64}
              className="h-16 w-16 object-contain"
            />
            <p className="text-sm font-semibold text-slate-700">
              Peta 3D tidak dapat ditampilkan di perangkat ini.
            </p>
            <Link
              href="/profil#peta-wilayah"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Lihat peta wilayah 2D
            </Link>
          </div>
        ) : shouldLoad ? (
          <PetaCibungur3DScene onError={handleError} />
        ) : (
          <SceneSkeleton />
        )}
      </div>

      {/* Overlay: badge */}
      <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-blue-700 shadow-xs backdrop-blur-md">
        <Box className="h-3.5 w-3.5" aria-hidden="true" />
        Peta 3D Desa
      </span>

      {/* Overlay: drag hint */}
      <span className="pointer-events-none absolute right-4 top-4 hidden items-center gap-1.5 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-slate-500 backdrop-blur-md sm:inline-flex">
        <Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />
        Seret untuk memutar
      </span>

      {/* Overlay: location */}
      <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs backdrop-blur-md">
        <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
        <span>
          Desa Cibungur
          <span className="hidden sm:inline">
            <span className="font-medium text-slate-400"> · </span>
            <span className="font-medium text-slate-500">
              Kec. Parungponteng
            </span>
          </span>
        </span>
      </div>

      {/* Overlay: link to map section */}
      <Link
        href="/profil#peta-wilayah"
        className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
      >
        Peta Wilayah
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}
