"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
import { maxMessageLength } from "@/utils";
import { TextField } from "@mui/material";
import React from "react";

const TextSection = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedVoiceOver);
  const { text } = requestedText;

  return (
    <TextField
      style={{ flex: 1 }}
      value={text}
      onChange={(event) => {
        const {
          currentTarget: { value },
        } = event;
        dispatch(setRequestedText({ ...requestedText, text:  value}));
      }}
      // rows={25}
      rows={10}
      placeholder="Insert Text"
      multiline
      inputProps={{ maxLength: maxMessageLength }}
    />
  );
};

export default TextSection;
