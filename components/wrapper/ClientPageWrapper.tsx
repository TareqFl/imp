"use client";
import { RecieveRequestedText } from "@/const";
import { db } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setClientsRequests } from "@/redux/reducers";
import {
  collection,
  onSnapshot,
  query,
  Timestamp,
  where,
} from "firebase/firestore";
import React from "react";

const ClientPageWrapper = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);

  React.useEffect(() => {
    if (user) {
      // Collection SnapShot
      const q = query(
        collection(db, "requests"),
        where("client", "==", user.email)
      );
      onSnapshot(q, (docs) => {
        let newDocs = [] as Array<RecieveRequestedText>;

        docs.forEach((doc) => {
          const request = doc.data() as RecieveRequestedText;
          const docDate = request.date as unknown as Timestamp;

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

        dispatch(setClientsRequests(newDocs));
      });

      // query chats
      // Collection SnapShot
      const qry = query(
        collection(db, "chats"),
        where("client", "==", user.email)
      );
      onSnapshot(qry, (docs) => {
        docs.forEach((doc) => {
          const data = doc.data();
          console.log(data);
        });
      });
    }
  }, [user]);

  return <React.Fragment>{children}</React.Fragment>;
};

export default ClientPageWrapper;
