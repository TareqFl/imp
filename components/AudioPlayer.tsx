"use client";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setAudioId,
  setAudioLink,
  setIsLoading,
  setIsPlaying,
} from "@/redux/reducers";
import React from "react";

const AudioPlayer = () => {
  const dispatch = useAppDispatch();
  const { audioLink, isPlaying } = useAppSelector((state) => state.audioPlayer);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (audioRef.current) {
      dispatch(setIsPlaying(false));

      dispatch(setAudioId(""));
      dispatch(setAudioLink(""));
    }
  }, []);

  React.useEffect(() => {
    const handleCanPlay = () => {
      dispatch(setIsPlaying(true));
      dispatch(setIsLoading(false));
    };
    const handleEnded = () => {
      dispatch(setIsPlaying(false));
    };
    if (audioRef.current) {
      audioRef.current.src = audioLink;
      audioRef.current.addEventListener("canplay", handleCanPlay);
      audioRef.current.addEventListener("ended", handleEnded);
    }
    return () => {
      audioRef.current?.removeEventListener("canplay", handleCanPlay);
      audioRef.current?.addEventListener("ended", handleEnded);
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
  }, [isPlaying]);

  return <audio ref={audioRef} />;
};

export default AudioPlayer;
