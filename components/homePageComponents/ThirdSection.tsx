"use client";
import { Button, CircularProgress, Stack } from "@mui/material";
import React from "react";

// import { db } from "@/firebase";
import _ from "lodash";
import {
  addDoc,
  collection,
  getDocs,
  query,
  Timestamp,
  where,
} from "firebase/firestore";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { toast } from "react-toastify";
import { resetRequestedText } from "@/redux/reducers";
import { SOUNDCARDS } from "@/const";
import {  requestVoiceOver, voice } from "@/utils";
import { WhatsApp } from "@mui/icons-material";
import { useBreakpoints } from "@/components/useBreakpoints";
import TextSection from "./thirdSection/TextSection";
import TextInfoSection from "./thirdSection/TextInfoSection";

const ThirdSection = () => {
     const dispatch = useAppDispatch();
  const requestedText = useAppSelector((state) => state.requestedVoiceOver);
  const allSoundCards = useAppSelector((state) => state.soundCards.allCards);
  const user = useAppSelector((state) => state.user);

  const { theme, text, audiosSelected, note, progress, language, ...others } =
    requestedText;

  const [isPending, setIsPending] = React.useState<boolean>(false);
  const [clearEventType, setClearEventType] = React.useState(false);
  const handleRequest = async () => {
    // if (user === null)
    //   return toast("Please sign in to make a request", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //     autoClose: 1500,
    //     hideProgressBar: true,
    //   });
    // if (text.length === 0)
    //   return toast("Please add text before you submit", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //     autoClose: 1500,
    //     hideProgressBar: true,
    //   });
    // if (audiosSelected.length === 0)
    //   return toast("Please Pick Voice Card before you submit", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //     autoClose: 1500,
    //     hideProgressBar: true,
    //   });
    // if (theme.length === 0)
    //   return toast("Please add event type before you submit", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //     autoClose: 1500,
    //     hideProgressBar: true,
    //   });
    // if (language.length === 0)
    //   return toast("Please select a langauge  before you submit", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "error",
    //     autoClose: 1500,
    //     hideProgressBar: true,
    //   });
    // setIsPending(true);
    // const { email } = user;
    // try {
    //   // const requestsCollectionRef = collection(db, "requests");
    //   let assignedTo: Array<string> = [];
    //   let soundCardsSelected: SOUNDCARDS = [];
    //   for (const { audioId } of audiosSelected) {
    //     const memberAssignedTo = allSoundCards.find(
    //       (el) => el.audioId === audioId
    //     );
    //     if (memberAssignedTo) {
    //       assignedTo.push(memberAssignedTo.name);
    //       soundCardsSelected.push(memberAssignedTo);
    //     }
    //   }
    //   const { id } = await addDoc(requestsCollectionRef, {
    //     client: email!,
    //     text,
    //     note,
    //     theme,
    //     language,
    //     editor: "Not Assigned",
    //     assignedTo: _.uniq(assignedTo),
    //     soundCardsSelected,
    //     progress,
    //     date: Timestamp.now(),
    //     approved: "On Hold",
    //   });
    //   let admins: Array<string> = [];
    //   const q = query(collection(db, "members"), where("isAdmin", "==", true));
    //   const querySnapshot = await getDocs(q);
    //   querySnapshot.forEach((doc) => {
    //     const data = doc.data();
    //     if (data.email) {
    //       admins.push(data.email);
    //     }
    //   });
    //   await fetch("/api/mail", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       to: admins,
    //       text: `Hello theres a new Client Request \nRequest ID: ${id}`,
    //       subject: "IMP Studio New Client Request",
    //     }),
    //   });
    //   toast("Request Sent Sccussfully", {
    //     position: "bottom-left",
    //     theme: "colored",
    //     type: "success",
    //     autoClose: 1500,
    //     hideProgressBar: true,
    //   });
    //   dispatch(resetRequestedText());
    //   setClearEventType((prev) => !prev);
    // } catch (error) {
    //   const err = error as Error;
    //   alert(err.message);
    // } finally {
    //   setIsPending(false);
    // }
  };
  const {isMobile} = useBreakpoints()
  return (
    <Stack flex={1} gap={4}  >
      <Stack flex={1} flexDirection={isMobile?'column':'row'} gap={1}>
        {/* Text for Voice over */}
        <TextSection />
        {/* Voice over and voice over theme */}
        <TextInfoSection clearEventType={clearEventType} />
      </Stack>
      <Button
        variant="contained"
        onClick={() => {
          const iteratedVoices: string[] = [];

          for (let i = 0; i < audiosSelected.length; i++) {
            const selected = audiosSelected[i];
            const match = voice.find((v) => v.src.includes(selected.audio));
            

            if (match) {
              const srcIndex = match.src.findIndex(src => src === selected.audio);
           
              iteratedVoices.push(`#${i}${srcIndex}`);
            }
          }

          requestVoiceOver(iteratedVoices.join(", "), text);
          dispatch(resetRequestedText());
        }}
        endIcon={<WhatsApp />}
        disabled={text.length === 0 ?true: audiosSelected.length === 0? true:false}
      >
        {isPending ? (
          <CircularProgress variant="indeterminate" color="inherit" />
        ) : (
          "Request VoiceOver"
        )}
      </Button>
    </Stack>
  );
}

export default ThirdSection