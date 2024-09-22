"use client";

import { Button, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

// app/not-found.tsx
export default function NotFound() {
  const router = useRouter();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      router.back();
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Stack
      alignItems={"center"}
      justifyContent={"center"}
      style={{ textAlign: "center", padding: "2rem", height: "100vh" }}
      gap={6}
      flex={1}
    >
      <Typography color="ButtonHighlight" fontWeight="bold" variant="h1">
        404
      </Typography>
      <Image
        width={275}
        height={275}
        src={"notFound.svg"}
        alt="Page Not Found"
        style={{
          display: "block",
          objectFit: "cover",
        }}
      />
      <Typography color="ButtonHighlight" fontWeight="bold" variant="h3">
        Page Not Found
      </Typography>
    </Stack>
  );
}
