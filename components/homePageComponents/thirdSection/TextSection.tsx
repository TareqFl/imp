"use client";


import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
import { TextareaAutosize } from "@mui/material";
import React from "react";

const TextSection = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const { text } = requestedText;

  return (
    <TextareaAutosize
      style={{ flex: 1, height: 200 }}
      value={text}
      onChange={(event) => {
        const {
          currentTarget: { value },
        } = event;
        dispatch(setRequestedText({ ...requestedText, text: value }));
      }}
      maxRows={10}
      placeholder="Insert Text"

    />
  );
};

export default TextSection;
