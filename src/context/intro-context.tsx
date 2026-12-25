"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { INTRO_SEEN_KEY } from "@/lib/intro";

type IntroContextValue = {
  /** True once the intro overlay starts opening, or right away when it is skipped. */
  revealed: boolean;
  /** Increments when the visitor explicitly replays the intro. */
  introKey: number;
  markRevealed: () => void;
  replayIntro: () => void;
};

const IntroContext = createContext<IntroContextValue>({
  revealed: true,
  introKey: 0,
  markRevealed: () => {},
  replayIntro: () => {},
});

export function IntroProvider({
  children,
  intro = false,
}: {
  children: ReactNode;
  /** Set when an intro overlay is mounted; it then calls markRevealed() as it opens. */
  intro?: boolean;
}) {
  const [revealed, setRevealed] = useState(!intro);
  const [introKey, setIntroKey] = useState(0);

  const markRevealed = useCallback(() => setRevealed(true), []);

  const replayIntro = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    try {
      window.sessionStorage.removeItem(INTRO_SEEN_KEY);
    } catch {
      // Ignore restricted sessionStorage
    }
    delete document.documentElement.dataset.introSeen;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setRevealed(false);
    setIntroKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.documentElement.dataset.introSeen === "1") {
      setRevealed(true);
    }
  }, []);

  const value = useMemo(
    () => ({ revealed, introKey, markRevealed, replayIntro }),
    [revealed, introKey, markRevealed, replayIntro],
  );

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export function useIntro() {
  return useContext(IntroContext);
}
