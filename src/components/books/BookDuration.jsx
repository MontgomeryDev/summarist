"use client";

import { AiOutlineClockCircle } from "react-icons/ai";

import useAudioDuration from "@/hooks/useAudioDuration";
import { formatTime } from "@/utils/formatTime";
import Skeleton from "@/components/ui/Skeleton";

export default function BookDuration({
  audioLink,
  showIcon = true,
}) {
  const { duration, loading, error } =
    useAudioDuration(audioLink);

  return (
    <span className="book-duration">
      {showIcon && <AiOutlineClockCircle />}

      {loading ? (
        <Skeleton
          width="48px"
          height="14px"
          borderRadius="4px"
        />
      ) : (
        <span>
          {error || duration === null
            ? "--:--"
            : formatTime(duration)}
        </span>
      )}
    </span>
  );
}