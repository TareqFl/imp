"use client";
import * as React from "react";
import { useTheme } from "@mui/material/styles";
import { Box } from "@mui/material";
import { ICLIENTS, RecieveRequestedText, TeamMember } from "@/const";
import { db } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setClients, setClientsRequests, setTeam } from "@/redux/reducers";
import { collection, onSnapshot, Timestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import TeamNavBar from "../navBar/teamNavBar/TeamNavBar";

export default function TeamWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useRouter();

  const dispatch = useAppDispatch();

  const clients = useAppSelector((state) => state.clients);

  const managementModal = useAppSelector((state) => state.managementModal);

  const theme = useTheme();

  const [open, setOpen] = React.useState(false);

  const [pendingRequests, setPendingRequests] = React.useState(0);

  React.useEffect(() => {
    // Collection SnapShot
    onSnapshot(collection(db, "requests"), (docs) => {
      let newDocs = [] as Array<RecieveRequestedText>;
      let pending = 0;
      docs.forEach((doc) => {
        const request = doc.data() as RecieveRequestedText;
        const docDate = request.date as unknown as Timestamp;

        // to capture number of new requests or unhandled requests
        if (request.progress === "Pending") {
          pending = pending + 1;
        }

        const {
          client,
          language,
          note,
          progress,
          theme,
          text,
          assignedTo,
          approved,
          soundCardsSelected,
          editor,
        } = request;
        newDocs.push({
          id: doc.id,
          client,
          language,
          note,
          progress,
          theme,
          text,
          assignedTo,
          approved,
          soundCardsSelected,
          editor,
          date: new Date(docDate.seconds * 1000).toLocaleDateString(),
        });
      });
      setPendingRequests((prev) => (prev = pending));

      dispatch(setClientsRequests(newDocs));
    });
    // Team Snapshot
    onSnapshot(collection(db, "members"), (docs) => {
      let team = [] as Array<TeamMember>;
      let clients = [] as Array<ICLIENTS>;
      docs.forEach((doc) => {
        const { email, isAdmin, isTeam, user, human, isClient, isEditor } =
          doc.data();

        if (isAdmin || isTeam) {
          team.push({
            email,
            isAdmin,
            isTeam,
            user,
            human,
            id: doc.id,
            isEditor,
          } as TeamMember);
        } else if (isClient) {
          clients.push({
            email,
            user,
          });
        }
      });
      dispatch(setTeam(team));
      dispatch(setClients(clients));
    });
  }, []);

  return (
    <Box>
      <TeamNavBar />

      {children}
    </Box>
  );
}
