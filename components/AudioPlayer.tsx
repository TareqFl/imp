"use client";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setIsLoading,
  setIsPlaying,
} from "@/redux/reducers";
import React from "react";

const AudioPlayer = () => {
  const dispatch = useAppDispatch();
  const { audioLink, isPlaying } = useAppSelector((state) => state.audioPlayer);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    const handleCanPlay = () => {
      dispatch(setIsPlaying(true));
      dispatch(setIsLoading(false));
    };
    const handleEnded = () => {
      dispatch(setIsPlaying(false));
    };

    // Store audio element in a local variable to avoid ref issues
    const currentAudio = audioRef.current;
    
    if (currentAudio) {
      currentAudio.src = audioLink;
      currentAudio.addEventListener("canplay", handleCanPlay);
      currentAudio.addEventListener("ended", handleEnded);
    }

    return () => {
      // Use the local reference to ensure consistency
      currentAudio?.removeEventListener("canplay", handleCanPlay);
      currentAudio?.removeEventListener("ended", handleEnded);
      currentAudio?.pause();
      dispatch(setIsPlaying(false));
    };
  }, [audioLink, dispatch]);

  React.useEffect(() => {
    const currentAudio = audioRef.current;
    if (currentAudio) {
      if (isPlaying) {
        currentAudio.play();
      } else {
        currentAudio.pause();
      }
    }
  }, [isPlaying]);

  return <audio ref={audioRef} />;
};

export default AudioPlayer;