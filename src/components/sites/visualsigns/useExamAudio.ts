
import { useCallback, useEffect, useRef, useState } from "react";
import { audioFile } from "@/lib/placement/bank";
import { BRAND } from "@/lib/placement/brand";
import type { PlacementEngine } from "@/lib/placement/engine";

interface ExamAudio {
  playingId: string | null;
  welcomeVisible: boolean;
  toggle: (id: string) => void;
  stop: () => void;
  skip: () => void;
  partNo: (id: string) => number;
  left: (id: string) => number;
  dismissWelcome: () => void;
}

export function useExamAudio(engine: PlacementEngine): ExamAudio {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [welcomeVisible, setWelcomeVisible] = useState(false);
  const playerRef = useRef<HTMLAudioElement | null>(null);
  const playingRef = useRef<string | null>(null);
  const tokenRef = useRef(0);

  const stop = useCallback(() => {
    const player = playerRef.current;
    if (player) {
      player.onended = null;
      player.onerror = null;
      try {
        player.pause();
      } catch {
        /* ignore */
      }
      playerRef.current = null;
    }
    playingRef.current = null;
    setPlayingId(null);
  }, []);

  const playSource = useCallback(
    (source: string, onEnd: () => void, onFail?: () => void) => {
      const audio = new Audio(source);
      playerRef.current = audio;
      audio.onended = onEnd;
      audio.onerror = onFail || onEnd;
      const attempt = audio.play();
      if (attempt && attempt.catch) {
        attempt.catch(() => {
          stop();
          onFail?.();
        });
      }
    },
    [stop],
  );

  const play = useCallback(
    (id: string) => {
      if (!engine.canPlay(id)) return;
      if (playingRef.current === id) {
        stop();
        return;
      }
      stop();
      const first = engine.plays(id) === 0;
      engine.markPlay(id);
      playingRef.current = id;
      setPlayingId(id);

      const main = audioFile(id, "main");
      const finish = () => {
        if (playingRef.current === id) {
          stop();
        }
      };
      const playMain = () => {
        if (playingRef.current !== id) return;
        if (!main) {
          finish();
          return;
        }
        playSource(main, finish, finish);
      };

      const intro = audioFile(id, "intro");
      if (first && intro) {
        playSource(intro, playMain, playMain);
        return;
      }
      if (!first && engine.state.lang === "en") {
        const again = audioFile("again", "main");
        if (again) {
          playSource(again, playMain, playMain);
          return;
        }
      }
      playMain();
    },
    [engine, playSource, stop],
  );

  const toggle = useCallback(
    (id: string) => {
      if (playingRef.current === id) stop();
      else play(id);
    },
    [play, stop],
  );

  const skip = useCallback(() => {
    stop();
    engine.skipListening();
  }, [engine, stop]);

  const partNo = useCallback(
    (id: string) => Object.keys(engine.form.audio).indexOf(id) + 1,
    [engine],
  );

  const left = useCallback((id: string) => 2 - engine.plays(id), [engine]);

  const dismissWelcome = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setWelcomeVisible(false);
  }, []);

  // Stop the exam recording as soon as the question changes.
  const itemKey =
    engine.screen === "test" && engine.currentItem
      ? `${engine.state.lang}:${engine.state.i}:${engine.currentItem.au || ""}`
      : "none";

  useEffect(() => {
    const frame = requestAnimationFrame(() => stop());
    return () => cancelAnimationFrame(frame);
  }, [itemKey, engine.screen, stop]);

  // The welcome message is spoken with the browser voice so it always carries
  // the current academy name instead of a recorded brand from the source site.
  useEffect(() => {
    if (!engine.welcomeToken || engine.welcomeToken === tokenRef.current) return;
    tokenRef.current = engine.welcomeToken;
    if (!engine.soundOn) return;
    const text =
      engine.state.lang === "fr"
        ? `Bienvenue au test de positionnement de ${BRAND.name}.`
        : `Welcome to the ${BRAND.name} placement test.`;
    const showTimer = window.setTimeout(() => setWelcomeVisible(true), 0);
    const hideTimer = window.setTimeout(() => setWelcomeVisible(false), 9000);
    const supported =
      "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
    if (supported) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = engine.state.lang === "fr" ? "fr-FR" : "en-US";
      utterance.rate = 0.95;
      utterance.onend = () => {
        window.clearTimeout(hideTimer);
        setWelcomeVisible(false);
      };
      utterance.onerror = () => {
        // Keep the branded welcome pill visible for the fallback duration when
        // the browser has no installed voice.
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [engine, engine.welcomeToken, engine.soundOn, engine.state.lang]);

  useEffect(() => {
    if (!engine.soundOn) {
      const timer = setTimeout(() => dismissWelcome(), 0);
      return () => clearTimeout(timer);
    }
  }, [dismissWelcome, engine.soundOn]);

  useEffect(() => {
    if (engine.screen === "result") {
      const timer = setTimeout(() => dismissWelcome(), 0);
      return () => clearTimeout(timer);
    }
  }, [dismissWelcome, engine.screen]);

  return {
    playingId,
    welcomeVisible,
    toggle,
    stop,
    skip,
    partNo,
    left,
    dismissWelcome,
  };
}
