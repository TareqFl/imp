"use client";
import { Typography } from "@mui/material";
import React from "react";

const PrivacyPolicy = () => {
  return (
    <Typography
      component={"button"}
      variant="caption"
      sx={{
        backgroundColor: "transparent",
        border: "none",
        cursor: "pointer",
      }}
      onClick={() => alert("Privacy Policy")}
    >
      Privacy Policy
    </Typography>
  );
};

export default PrivacyPolicy;
