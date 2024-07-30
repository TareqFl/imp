"use client";
import { Button, Stack } from "@mui/material";
import React from "react";
import TextSection from "./TextSection";
import TextInfoSection from "./TextInfoSection";
import { db } from "@/firebase";
import { TRequestedText, useAppContext } from "@/contextApi";
import { addDoc, collection, Timestamp } from "firebase/firestore";

const CustomContainer = () => {
  const {
    state: { requestedText, user },
  } = useAppContext();
  const { theme, text } = requestedText;
  const handleRequest = async () => {
    try {
      if (user === null) return alert("please sign in");
      const requestsCollectionRef = collection(db, "requests");
      const req_Doc: TRequestedText = {
        team: "Marwa",
        theme: theme ? theme : "",
        client: user.email!,
        date: Timestamp.now(),
        category: "Happy",
        language: "Arabic",
        note: "blablabal",
        progress: "Pending",
        text: "asdasda",
      };
      await addDoc(requestsCollectionRef, { ...req_Doc });
    } catch (error) {
      const err = error as Error;
      alert(err.message);
    }
  };
  return (
    <Stack flex={1} gap={1}>
      <Stack width={"100%"} flexDirection={"row"} gap={1}>
        {/* Text for Voice over */}
        <TextSection />
        {/* Voice over and voice over theme */}
        <TextInfoSection />
      </Stack>
      <Button variant="contained" onClick={handleRequest}>
        Request VoiceOver
      </Button>
    </Stack>
  );
};

export default CustomContainer;
