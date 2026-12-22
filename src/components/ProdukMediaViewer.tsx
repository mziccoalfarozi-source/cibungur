"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { Box, Image as ImageIcon, Pause, Play, Rotate3d } from "lucide-react";

const Produk3DScene = dynamic(() => import("./Produk3DScene"), {
  ssr: false,
  loading: () => null,
});

type ViewMode = "gambar" | "3d";
type ModelState = "loading" | "ready" | "error";

interface ProdukMediaViewerProps {
  /** Path to the 3D model (.glb). */
  src?: string;
  /** Path to a product photo. */
  gambar?: string;
  /** Product name, used for accessible labels. */
  alt: string;
}

export default function ProdukMediaViewer({
  src,
  gambar,
  alt,
}: ProdukMediaViewerProps) {
  const hasModel = Boolean(src);
  const hasImage = Boolean(gambar);
  const canSwitch = hasModel && hasImage;

  // Default to the photo when available; 3D-only products open in 3D mode.
  const [mode, setMode] = useState<ViewMode>(() =>
    hasImage ? "gambar" : "3d",
  );
  const [modelState, setModelState] = useState<ModelState>("loading");
  const [attempt, setAttempt] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  const activeMode: ViewMode =
    mode === "3d" && !hasModel
      ? "gambar"
      : mode === "gambar" && !hasImage
        ? "3d"
        : mode;

  const handleReady = useCallback(() => setModelState("ready"), []);
  const handleError = useCallback(() => setModelState("error"), []);

  const selectMode = (next: ViewMode) => {
    if (next === activeMode) return;
    if (next === "3d") {
      setModelState("loading");
      setAttempt((value) => value + 1);
    }
    setMode(next);
  };

  const retryModel = () => {
    setModelState("loading");
    setAttempt((value) => value + 1);
  };

  // Open media stage: no frame card, the product sits directly on the page background.
  const frameClass =
    "relative aspect-[4/3] w-full overflow-hidden";

  return (
    <div className={frameClass}>

      {activeMode === "gambar" && gambar ? (
        <Image
          src={gambar}
          alt={`Foto produk ${alt}`}
          fill
          sizes="(min-width: 1024px) 640px, (min-width: 640px) 85vw, 100vw"
          className="object-contain p-4 pb-20 drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)] sm:p-6 sm:pb-20"
        />
      ) : activeMode === "3d" && src ? (
        modelState === "error" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <Box className="h-7 w-7" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-slate-700">
              Model 3D belum dapat ditampilkan.
            </p>
            <p className="max-w-xs text-xs leading-relaxed text-slate-500">
              {hasImage
                ? "Coba muat ulang model, atau tampilkan foto produk."
                : "Coba muat ulang beberapa saat lagi."}
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={retryModel}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Coba Lagi
              </button>
              {hasImage && (
                <button
                  type="button"
                  onClick={() => selectMode("gambar")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Tampilkan Gambar
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Contact shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[24%] left-1/2 h-8 w-[46%] -translate-x-1/2 rounded-[100%] bg-blue-900/10 blur-2xl"
            />

            <div className="absolute inset-0">
              <Produk3DScene
                key={attempt}
                src={src}
                alt={`Model 3D ${alt}`}
                autoRotate={autoRotate}
                onReady={handleReady}
                onError={handleError}
              />
            </div>

            {/* Loading state */}
            <div
              aria-hidden={modelState === "ready"}
              className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/70 transition-opacity duration-500 ${
                modelState === "ready" ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <Box className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-slate-500">
                Memuat model 3D…
              </span>
            </div>
          </>
        )
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <Box className="h-7 w-7" aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold text-slate-700">
            Media produk belum tersedia.
          </p>
        </div>
      )}

      {/* Overlay: mode switch under the stage */}
      {canSwitch ? (
        <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center px-4">
          <div
            role="group"
            aria-label="Pilih tampilan produk"
            className="inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/90 p-1 shadow-sm backdrop-blur-md"
          >
            <button
              type="button"
              aria-pressed={activeMode === "gambar"}
              onClick={() => selectMode("gambar")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                activeMode === "gambar"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Foto
            </button>
            <button
              type="button"
              aria-pressed={activeMode === "3d"}
              onClick={() => selectMode("3d")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                activeMode === "3d"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              3D
            </button>
            {activeMode === "3d" && modelState !== "error" && (
              <>
                <span
                  className="mx-0.5 h-5 w-px bg-slate-200"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setAutoRotate((value) => !value)}
                  aria-pressed={autoRotate}
                  aria-label={
                    autoRotate
                      ? "Hentikan putar otomatis"
                      : "Aktifkan putar otomatis"
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    autoRotate
                      ? "text-blue-700 hover:bg-blue-50"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {autoRotate ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">Putar otomatis</span>
                </button>
              </>
            )}
          </div>
        </div>
      ) : hasModel || hasImage ? (
        <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-blue-700 shadow-xs backdrop-blur-md">
          {hasModel ? (
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {hasModel ? "Tampilan 3D" : "Foto Produk"}
        </span>
      ) : null}

      {/* Overlay: drag hint */}
      {activeMode === "3d" && hasModel && modelState !== "error" && (
        <span className="pointer-events-none absolute right-4 top-4 hidden items-center gap-1.5 rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-slate-500 backdrop-blur-md sm:inline-flex">
          <Rotate3d className="h-3.5 w-3.5" aria-hidden="true" />
          Seret untuk memutar
        </span>
      )}
    </div>
  );
}
