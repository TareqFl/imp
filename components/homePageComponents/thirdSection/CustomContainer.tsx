"use client";
import { Button, CircularProgress, Stack } from "@mui/material";
import React from "react";
import TextSection from "./TextSection";
import TextInfoSection from "./TextInfoSection";
import { db } from "@/firebase";

import { addDoc, collection, Timestamp } from "firebase/firestore";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { User } from "firebase/auth";
import { toast } from "react-toastify";
import { resetRequestedText } from "@/redux/reducers";

const CustomContainer = () => {
  const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedText);
  const user = useAppSelector((state) => state.user);
  const { theme, text, human, language, note } = requestedText;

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
    if (theme.length === 0)
      return toast("Please add event type before you submit", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });

    if (human === null)
      return toast("Please choose voice type to make a request", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });
    if (!language)
      return toast("Please pick a language before you submit", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
        autoClose: 1500,
        hideProgressBar: true,
      });
    // if (team === undefined) return alert("PLease Pick A Sound Card");
    setIsPending(true);

    const { email } = JSON.parse(user) as User;

    try {
      const requestsCollectionRef = collection(db, "requests");

      await addDoc(requestsCollectionRef, {
        ...requestedText,
        client: email!,
        date: Timestamp.now(),
        assignedTo: "Not Assigned",
      });
      toast("Request Sent Sccussfully", {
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
