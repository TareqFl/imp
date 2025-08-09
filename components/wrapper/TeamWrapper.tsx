"use client";
import * as React from "react";
import { RecieveRequestedText, TeamMember } from "@/const";
// import { db } from "@/firebase";
import { useAppDispatch } from "@/redux/hooks";
import { setClientsRequests, setTeam } from "@/redux/reducers";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";

import TeamNavBar from "../navBar/teamNavBar/TeamNavBar";

export default function TeamWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();

  // React.useEffect(() => {
  //   // Collection SnapShot
  //   const q = query(collection(db, "requests"), orderBy("date", "desc"));
  //   onSnapshot(q, (docs) => {
  //     let newDocs = [] as Array<RecieveRequestedText>;
  //     console.log(docs);
  //     docs.forEach((doc) => {
  //       const request = doc.data() as RecieveRequestedText;
  //       const docDate = request.date as unknown as Timestamp;

  //       const {
  //         client,
  //         language,
  //         note,
  //         progress,
  //         theme,
  //         text,
  //         assignedTo,
  //         approved,
  //         soundCardsSelected,
  //         editor,
  //       } = request;

  //       newDocs.push({
  //         id: doc.id,
  //         client,
  //         language,
  //         note,
  //         progress,
  //         theme,
  //         text,
  //         assignedTo,
  //         approved,
  //         soundCardsSelected,
  //         editor,
  //         date: new Date(docDate.seconds * 1000).toLocaleDateString(),
  //       });
  //     });

  //     dispatch(setClientsRequests(newDocs));
  //   });

  //   // Team Snapshot
  //   onSnapshot(collection(db, "members"), (docs) => {
  //     let team = [] as Array<TeamMember>;

  //     docs.forEach((doc) => {
  //       const { email, isAdmin, isTeam, user, human, isEditor } = doc.data();

  //       if (isAdmin || isTeam) {
  //         team.push({
  //           email,
  //           isAdmin,
  //           isTeam,
  //           user,
  //           human,
  //           id: doc.id,
  //           isEditor,
  //         } as TeamMember);
  //       }
  //     });
  //     dispatch(setTeam(team));
  //   });
  // }, []);

  return (
    <React.Fragment>
      <TeamNavBar />

      {children}
    </React.Fragment>
  );
}
