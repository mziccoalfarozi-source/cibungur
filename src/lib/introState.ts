// Versioned so bumping it re-enables the intro once for every visitor.
export const INTRO_SEEN_KEY = "cibungur-intro-seen-v3";

// Tracks the one-time intro on the home page so the hero 3D map waits until
// the intro starts closing before booting its own WebGL scene.
let introFinished = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  if (introFinished) return;
  introFinished = true;
  const pending = [...listeners];
  listeners.clear();
  pending.forEach((listener) => listener());
}

export function whenIntroFinishes(callback: () => void): () => void {
  if (introFinished) {
    callback();
    return () => {};
  }
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
