"use client";
import { requestText } from "@/const";
import { useAppContext } from "@/contextApi";
import { TextareaAutosize } from "@mui/material";
import React from "react";

const TextSection = () => {
  const {
    state: {
      requestedText,
    },
    setRequestedText,
  } = useAppContext();
  const { text,  theme }= requestedText
  const [value, setText] = React.useState(requestText);

  React.useEffect(() => {
    setText(text);
  }, [text]);

  return (
    <TextareaAutosize
      style={{ flex: 1, height: 200 }}
      value={value}
      onChange={(event) => setText((prev) => (prev = event.target.value))}
      maxRows={10}
      placeholder="Insert Text"
      onBlur={() => setRequestedText({ ...requestedText, theme, text: value })}
    />
  );
};

export default TextSection;
