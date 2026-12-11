"use client";

import { useRef, useState } from "react";

import {
  AiFillPlayCircle,
  AiFillPauseCircle,
} from "react-icons/ai";

import {
  TbRewindBackward10,
  TbRewindForward10,
} from "react-icons/tb";

import { formatTime } from "@/utils/formatTime";

export default function AudioPlayer({ book }) {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  async function togglePlay() {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      setError("");

      if (audio.paused) {
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (err) {
      console.error("Audio playback failed:", err);
      setError("Unable to play audio. Please try again.");
    }
  }

  function handleLoadedMetadata() {
    const audio = audioRef.current;

    if (!audio) return;

    setDuration(
      Number.isFinite(audio.duration)
        ? audio.duration
        : 0
    );
  }

  function handleTimeUpdate() {
    const audio = audioRef.current;

    if (!audio) return;

    setCurrentTime(audio.currentTime);
  }

  function skipAudio(seconds) {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) {
      return;
    }

    const newTime = Math.min(
      Math.max(audio.currentTime + seconds, 0),
      audio.duration
    );

    audio.currentTime = newTime;
    setCurrentTime(newTime);
  }

  function handleSeek(e) {
    const audio = audioRef.current;

    if (!audio || !duration) return;

    const newTime = Number(e.target.value);

    audio.currentTime = newTime;
    setCurrentTime(newTime);
  }

  function handleEnded() {
    setIsPlaying(false);
  }

  const progress =
    duration > 0
      ? (currentTime / duration) * 100
      : 0;

  return (
    <div className="audio-player">
      <audio
        ref={audioRef}
        src={book.audioLink}
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onDurationChange={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleEnded}
        onError={() => {
          setIsPlaying(false);
          setError("Unable to load audio.");
        }}
      />

      <div className="audio-player__book">
        <img
          className="audio-player__image"
          src={book.imageLink}
          alt={book.title}
        />

        <div className="audio-player__details">
          <div className="audio-player__title">
            {book.title}
          </div>

          <div className="audio-player__author">
            {book.author}
          </div>
        </div>
      </div>

      <div className="audio-player__controls">
        <button
          type="button"
          className="audio-player__skip"
          onClick={() => skipAudio(-10)}
          disabled={!duration}
          aria-label="Skip backward 10 seconds"
        >
          <TbRewindBackward10 />
        </button>

        <button
          type="button"
          className="audio-player__play"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <AiFillPauseCircle />
          ) : (
            <AiFillPlayCircle />
          )}
        </button>

        <button
          type="button"
          className="audio-player__skip"
          onClick={() => skipAudio(10)}
          disabled={!duration}
          aria-label="Skip forward 10 seconds"
        >
          <TbRewindForward10 />
        </button>
      </div>

      <div className="audio-player__progress">
        <span className="audio-player__time">
          {formatTime(currentTime)}
        </span>

        <input
          className="audio-player__range"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={currentTime}
          onChange={handleSeek}
          disabled={!duration}
          aria-label="Audio playback position"
          style={{
            "--progress": `${progress}%`,
          }}
        />

        <span className="audio-player__time">
          {formatTime(duration)}
        </span>
      </div>

      {error && (
        <div className="audio-player__error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}