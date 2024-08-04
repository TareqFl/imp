"use client";
import { useAppContext } from "@/contextApi";
import { Stack, TextField } from "@mui/material";
import React from "react";

const TextForm = () => {
  const {
    state: { requestedText },
    setRequestedText,
  } = useAppContext();

  const [value, setText] = React.useState("");

  return (
    <Stack gap={1}>
      <TextField
        placeholder="Wedding, Graduation, Celebration, Ad...etc"
        label="Event Type"
        fullWidth
        value={value}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => setRequestedText({ ...requestedText, theme: value })}
      />
    </Stack>
  );
};

export default TextForm;
