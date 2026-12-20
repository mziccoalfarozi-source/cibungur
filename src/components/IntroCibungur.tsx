"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { Map, X } from "lucide-react";
import { finishIntro, INTRO_SEEN_KEY } from "@/lib/introState";

const PetaScene = dynamic(() => import("./PetaCibungur3DScene"), {
  ssr: false,
  loading: () => null,
});

// How long the intro stays once the 3D map is visible.
const HOLD_AFTER_READY_MS = 3000;
// Shorter hold when the 3D map could not be shown (fallback icon + title).
const FALLBACK_HOLD_MS = 2200;
// Hard cap so a slow download can never trap the visitor on the intro.
const MAX_LOAD_WAIT_MS = 6000;

const TITLE = "Cibungur";

const noopSubscribe = () => () => {};

type SceneStatus = "loading" | "ready" | "error";

function hasSeenIntro() {
  try {
    return window.localStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberIntroSeen() {
  try {
    window.localStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage can be unavailable (private mode / blocked); the intro will
    // simply be shown again on the next visit.
  }
}

export default function IntroCibungur() {
  const [visible, setVisible] = useState(true);
  const [status, setStatus] = useState<SceneStatus>("loading");

  // Server/hydration always renders the intro markup; after hydration this
  // flips to true for returning visitors. The result is captured once so the
  // exit animation still plays right after we mark a first-time visit as seen.
  // The pre-paint script already hid the overlay via CSS, so nothing flashes.
  const seenSnapshotRef = useRef<boolean | null>(null);
  const getSeenSnapshot = useCallback(() => {
    if (seenSnapshotRef.current === null) {
      seenSnapshotRef.current = hasSeenIntro();
    }
    return seenSnapshotRef.current;
  }, []);
  const alreadySeen = useSyncExternalStore(
    noopSubscribe,
    getSeenSnapshot,
    () => false,
  );
  const active = visible && !alreadySeen;

  const dismiss = useCallback(() => {
    rememberIntroSeen();
    // Start the hero map while the curtain slides up.
    finishIntro();
    setVisible(false);
  }, []);

  const handleReady = useCallback(() => setStatus("ready"), []);
  const handleError = useCallback(() => setStatus("error"), []);

  // Returning visitors: release the hero map (the overlay itself is already
  // hidden by CSS and not rendered once `alreadySeen` is known).
  useEffect(() => {
    if (hasSeenIntro()) {
      finishIntro();
    }
  }, []);

  // Hold the intro for a moment once the map is on screen, then auto-close.
  useEffect(() => {
    if (!active || status === "loading") return;
    const hold = status === "ready" ? HOLD_AFTER_READY_MS : FALLBACK_HOLD_MS;
    const timer = setTimeout(dismiss, hold);
    return () => clearTimeout(timer);
  }, [active, status, dismiss]);

  // If the model is still loading after the cap, close the intro anyway.
  useEffect(() => {
    if (!active) return;
    const cap = setTimeout(dismiss, MAX_LOAD_WAIT_MS);
    return () => clearTimeout(cap);
  }, [active, dismiss]);

  // Lock page scroll & allow skipping with Escape or Enter.
  useEffect(() => {
    if (!active) return;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter") {
        dismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, dismiss]);

  const mapShown = status === "ready";
  const titleShown = status !== "loading";
  const holdMs = status === "ready" ? HOLD_AFTER_READY_MS : FALLBACK_HOLD_MS;

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.dataset.introSeen = "true";
      }}
    >
      {active && (
        <motion.div
          key="intro-cibungur"
          data-intro-overlay
          role="dialog"
          aria-modal="true"
          aria-label="Intro Desa Cibungur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{
            opacity: { duration: 0.4, ease: "easeOut" },
            y: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#061531] text-white"
        >
          {/* Background layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(40,102,235,0.38),transparent_58%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(148,197,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.14)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_72%)]"
          />

          {/* Skip button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-5 top-5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/85 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:right-8 sm:top-8"
          >
            <span>Lewati</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {/* 3D Map */}
          <div className="relative z-10 flex h-[40vh] max-h-[420px] min-h-[230px] w-full max-w-4xl items-center justify-center px-2 sm:h-[46vh]">
            {/* Quiet loading placeholder on the empty background */}
            <AnimatePresence>
              {status === "loading" && (
                <motion.div
                  key="map-loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-36 w-48 animate-pulse rounded-[42%] bg-blue-400/15 blur-[1px] sm:h-44 sm:w-64" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Fallback when WebGL / model can't be shown */}
            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="flex flex-col items-center gap-3"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-white/5 text-blue-200 backdrop-blur-md">
                  <Map className="h-9 w-9" />
                </span>
              </motion.div>
            )}

            {/* Scene (always mounted so it can load while hidden) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={
                mapShown
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.9, y: 16 }
              }
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full w-full"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-1/2 h-1/2 -translate-y-1/4 rounded-[100%] bg-blue-500/25 blur-3xl"
              />
              <div className="relative h-full w-full">
                <PetaScene onReady={handleReady} onError={handleError} />
              </div>
            </motion.div>
          </div>

          {/* Title below the map */}
          <div className="relative z-10 mt-1 flex flex-col items-center px-4 text-center sm:mt-3">
            <h1
              aria-label={TITLE}
              className="flex justify-center overflow-hidden pb-1 text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl"
            >
              {TITLE.split("").map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  aria-hidden="true"
                  initial={{ y: "112%", opacity: 0 }}
                  animate={
                    titleShown
                      ? { y: "0%", opacity: 1 }
                      : { y: "112%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.12 + index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={
                titleShown ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
              className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-blue-200/80 sm:text-xs md:text-sm"
            >
              Desa Cibungur · Kec. Parungponteng
            </motion.p>
          </div>

          {/* Auto-dismiss progress line */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-1/2 h-[2px] w-36 -translate-x-1/2 overflow-hidden rounded-full bg-white/15 sm:bottom-10 sm:w-44"
          >
            {status !== "loading" && (
              <motion.div
                key={status}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: holdMs / 1000, ease: "linear" }}
                className="h-full w-full origin-left rounded-full bg-blue-400"
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
