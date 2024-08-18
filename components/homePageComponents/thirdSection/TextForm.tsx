"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setRequestedText } from "@/redux/reducers";
import { Stack, TextField } from "@mui/material";
import React from "react";

const TextForm = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const { theme } = requestedText;

  return (
    <Stack gap={1}>
      <TextField
        placeholder="For a wedding, graduation, celebration, advertise...."
        label="Event Type"
        fullWidth
        value={theme}
        onChange={(e) => {
          const {
            currentTarget: { value },
          } = e;

          dispatch(setRequestedText({ ...requestedText, theme: value }));
        }}
      />
    </Stack>
  );
};

export default TextForm;
