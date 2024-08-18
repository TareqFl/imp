"use client";
import { Data, TeamMember } from "@/const";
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
        let newDocs = [] as Array<Data>;
        docs.forEach((doc) => {
          const newDock = doc.data() as Data;
          newDocs.push({
            client: newDock.client,
            category: newDock.category,
            language: newDock.language,
            note: newDock.note,
            progress: newDock.progress,
            team: newDock.team,
            text: newDock.text,
            date:
              newDock.date instanceof Timestamp
                ? newDock.date
                : Timestamp.fromDate(new Date(newDock.date)),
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
