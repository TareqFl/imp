"use client";
import { Button, CircularProgress, Stack } from "@mui/material";
import React from "react";
import TextSection from "./TextSection";
import TextInfoSection from "./TextInfoSection";
import { db } from "@/firebase";

import { addDoc, collection, Timestamp } from "firebase/firestore";
import { TRequestedText } from "@/const";
import { useAppSelector } from "@/redux/hooks";
import { User } from "firebase/auth";

const CustomContainer = () => {
  const requestedText = useAppSelector((state) => state.requestedText);
  const user = useAppSelector((state) => state.user);
  const { theme, text } = requestedText;

  const [isPending, setIsPending] = React.useState<boolean>(false);

  const handleRequest = async () => {
    if (user === null) return alert("please sign in");
    if (text.length === 0) return alert("Please Add Text");
    if (theme.length === 0) return alert("Please Explain The Event Type");
    // if (team === undefined) return alert("PLease Pick A Sound Card");
    setIsPending(true);
    try {
      const requestsCollectionRef = collection(db, "requests");
      const req_Doc: TRequestedText = {
        team: "Marwa",
        theme: theme ? theme : "",
        client: (JSON.parse(user) as User).email!,
        date: JSON.stringify(Timestamp.now()),
        category: "Happy",
        language: "Arabic",
        note: "blablabal",
        progress: "Pending",
        text: "asdasda",
      };
      await addDoc(requestsCollectionRef, {
        ...req_Doc,
        date: JSON.parse(req_Doc.date),
      });
    } catch (error) {
      const err = error as Error;
      alert(err.message);
    } finally {
      setIsPending(false);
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
        {isPending ? (
          <CircularProgress variant="indeterminate" color="inherit" />
        ) : (
          "Request VoiceOver"
        )}
      </Button>
    </Stack>
  );
};

export default CustomContainer;
