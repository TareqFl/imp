"use client";
import { Button } from "@mui/material";
import React from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/contextApi";

const NavButton = ({ path, text }: { path: string; text: string }) => {
  const {
    state: { user },
  } = useAppContext();
  const router = useRouter();



  
  if (user !== null) {
    return <></>;
  }
  return (
    <Button color="inherit" onClick={() => router.push(path)}>
      {text}
    </Button>
  );
};

export default NavButton;
