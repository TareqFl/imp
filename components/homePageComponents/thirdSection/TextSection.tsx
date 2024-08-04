"use client";

import { useAppContext } from "@/contextApi";
import { TextareaAutosize } from "@mui/material";
import React from "react";

const TextSection = () => {
  const {
    state: { requestedText },
    setRequestedText,
  } = useAppContext();
  const { text, theme } = requestedText;
  const [value, setValue] = React.useState("");

  React.useEffect(() => {
    setValue(text);
  }, [text]);

  return (
    <TextareaAutosize
      style={{ flex: 1, height: 200 }}
      // value={value}
      // onChange={(event) => setValue((prev) => (prev = event.target.value))}
      maxRows={10}
      placeholder="Insert Text"
      onBlur={() => setRequestedText({ ...requestedText, theme, text: value })}
      name=""
    />
  );
};

export default TextSection;
