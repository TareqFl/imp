"use client";
import { Button, CircularProgress, Stack } from "@mui/material";
import React from "react";
import TextSection from "./TextSection";
import TextInfoSection from "./TextInfoSection";
import { db } from "@/firebase";

import { addDoc, collection, Timestamp } from "firebase/firestore";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { toast } from "react-toastify";
import { resetRequestedText } from "@/redux/reducers";

const CustomContainer = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const allSoundCards = useAppSelector((state) => state.soundCards.allCards);
  const user = useAppSelector((state) => state.user);
  const { theme, text, audioId } = requestedText;

  const [isPending, setIsPending] = React.useState<boolean>(false);

  const handleRequest = async () => {
    if (user === null)
      return toast("Please sign in to make a request", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });
    if (text.length === 0)
      return toast("Please add text before you submit", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });
    if (audioId.length === 0)
      return toast("Please Pick Voice Card before you submit", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });
    if (theme.length === 0)
      return toast("Please add event type before you submit", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });

    setIsPending(true);

    const { email } = user;

    try {
      const requestsCollectionRef = collection(db, "requests");
      let assignedTo = "";
      let category = "";
      let human = "";
      let language = "";
      for (const soundCard of allSoundCards) {
        if (soundCard.id === audioId) {
          assignedTo = soundCard.name;
          category = soundCard.category;
          human = soundCard.human;
          language = soundCard.language;
          break;
        }
      }

      await addDoc(requestsCollectionRef, {
        ...requestedText,
        assignedTo,
        category,
        human,
        language,
        client: email!,
        date: Timestamp.now(),
        approved: false,
      });

      const response = await fetch("/api/mail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      toast("Request Sent Sccussfully" + JSON.stringify(result), {
        position: "bottom-left",
        theme: "colored",
        type: "success",
        autoClose: 1500,
        hideProgressBar: true,
      });

      dispatch(resetRequestedText());
    } catch (error) {
      const err = error as Error;
      alert(err.message);
    } finally {
      setIsPending(false);
    }
  };
  return (
    <Stack flex={1} gap={4}>
      <Stack width={"100%"} flexDirection={"row"} gap={1}>
        {/* Text for Voice over */}
        <TextSection />
        {/* Voice over and voice over theme */}
        <TextInfoSection />
      </Stack>
      <Button
        variant="contained"
        //  onClick={handleRequest}
        onClick={async () => {
          try {
            const response = await fetch("/api/mail", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
            });
            const result = await response.json();
            toast("Request Sent Sccussfully" + JSON.stringify(result), {
              position: "bottom-left",
              theme: "colored",
              type: "success",
              autoClose: 1500,
              hideProgressBar: true,
            });
          } catch (error) {
            const err = error as Error;
            toast(err.message, {
              position: "bottom-left",
              theme: "colored",
              type: "success",
              autoClose: 1500,
              hideProgressBar: true,
            });
          }
        }}
      >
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
