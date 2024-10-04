import { CircularProgress } from "@mui/material";
import React from "react";

const PageLoader = () => {
  return (
    <CircularProgress
      thickness={10}
      sx={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(50%,50%)",
      }}
    />
  );
};

export default PageLoader;
