"use client";
import { Button } from "@mui/material";
import React from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/redux/hooks";

const NavButton = ({ path, text }: { path: string; text: string }) => {
  const { user } = useAppSelector((state) => state.user);
  const router = useRouter();

  if (user.length !== 0) {
    return <></>;
  }
  return (
    <Button color="inherit" onClick={() => router.push(path)}>
      {text}
    </Button>
  );
};

export default NavButton;
