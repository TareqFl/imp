"use client";
import { Typography } from "@mui/material";
import React from "react";

const TermsPolicy = () => {
  return (
    <Typography
      component={"button"}
      variant="caption"
      sx={{
        backgroundColor: "transparent",
        border: "none",
        cursor: "pointer",
      }}
      onClick={() => alert("Terms of Service")}
    >
      Terms of Service
    </Typography>
  );
};

export default TermsPolicy;
