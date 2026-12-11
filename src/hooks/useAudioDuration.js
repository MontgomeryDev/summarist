"use client";

import { useEffect, useState } from "react";

const durationCache = new Map();

export default function useAudioDuration(audioLink) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!audioLink || durationCache.has(audioLink)) {
      return;
    }

    let cancelled = false;

    const audio = new Audio();

    audio.preload = "metadata";

    function handleLoadedMetadata() {
      if (cancelled) return;

      const duration = audio.duration;

      if (Number.isFinite(duration) && duration > 0) {
        durationCache.set(audioLink, duration);

        setResult({
          audioLink,
          duration,
          error: false,
        });
      } else {
        handleError();
      }
    }

    function handleError() {
      if (cancelled) return;

      setResult({
        audioLink,
        duration: null,
        error: true,
      });
    }

    audio.addEventListener(
      "loadedmetadata",
      handleLoadedMetadata
    );

    audio.addEventListener("error", handleError);

    audio.src = audioLink;

    return () => {
      cancelled = true;

      audio.removeEventListener(
        "loadedmetadata",
        handleLoadedMetadata
      );

      audio.removeEventListener("error", handleError);

      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    };
  }, [audioLink]);

  const cachedDuration = durationCache.get(audioLink);

  const currentResult =
    result?.audioLink === audioLink ? result : null;

  const duration =
    cachedDuration ?? currentResult?.duration ?? null;

  return {
    duration,
    loading: Boolean(
      audioLink && duration === null && !currentResult?.error
    ),
    error: currentResult?.error ?? false,
  };
}