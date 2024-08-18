"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
import { TextareaAutosize, TextField } from "@mui/material";
import React from "react";

const TextSection = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const { text } = requestedText;

  return (
    <TextField
      style={{ flex: 1 }}
      value={text}
      onChange={(event) => {
        const {
          currentTarget: { value },
        } = event;
        dispatch(setRequestedText({ ...requestedText, text: value }));
      }}
      rows={12}
      maxRows={100}
      placeholder="Insert Text"
      multiline
    />
  );
};

export default TextSection;
