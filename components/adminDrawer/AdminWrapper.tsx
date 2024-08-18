"use client";
import { Data, RecieveRequestedText, TeamMember } from "@/const";
import { db } from "@/firebase";
import { useAppDispatch } from "@/redux/hooks";
import { setClientsRequests, setTeam } from "@/redux/reducers";
import { collection, onSnapshot, Timestamp } from "firebase/firestore";
import React from "react";

const AdminWrapper = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  React.useEffect(() => {
    (async () => {
      // Collection SnapShot
      onSnapshot(collection(db, "requests"), (docs) => {
        let newDocs = [] as Array<RecieveRequestedText>;
        docs.forEach((doc) => {
          const newDock = doc.data() as RecieveRequestedText;
          const docDate = newDock.date as unknown as Timestamp;
          newDocs.push({
            id: doc.id,
            client: newDock.client,
            language: newDock.language,
            note: newDock.note,
            progress: newDock.progress,
            human: newDock.human,
            theme: newDock.theme,
            text: newDock.text,
            date: new Date(docDate.seconds * 1000).toLocaleDateString(),
            assignedTo: newDock.assignedTo,
          });
        });
        dispatch(setClientsRequests(newDocs));
      });
      // Team Snapshot
      onSnapshot(collection(db, "team"), (docs) => {
        let team = [] as Array<TeamMember>;
        docs.forEach((doc) => {
          const { email, isAdmin, isTeam, user, human } =
            doc.data() as TeamMember;
          team.push({
            email,
            isAdmin,
            isTeam,
            user,
            human,
          } as TeamMember);
        });
        dispatch(setTeam(team));
      });
    })();
  }, []);
  return <div>{children}</div>;
};

export default AdminWrapper;
