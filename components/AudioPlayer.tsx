"use client";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setIsPlaying } from "@/redux/reducers";
import React from "react";

const AudioPlayer = () => {
  const dispatch = useAppDispatch();
  const { audioLink, isLoading, isPlaying } = useAppSelector(
    (state) => state.audioPlayer
  );
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = audioLink;
    }
    return () => {
      audioRef.current?.pause();
      dispatch(setIsPlaying(false));
    };
  }, [audioLink]);
  React.useEffect(() => {
    if (audioRef.current) {
      // Play audio
      if (isPlaying) {
        audioRef.current.play();
      }
      // PauseAudio
      if (!isPlaying) {
        audioRef.current.pause();
      }
    }

    return () => {
      audioRef.current?.pause();
    };
  }, [isPlaying]);

  return <audio ref={audioRef} />;
};

export default AudioPlayer;
