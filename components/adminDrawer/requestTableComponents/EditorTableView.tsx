import CustomAutoComplete from "@/components/CustomAutoComplete";

// import { db } from "@/firebase";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setOpenRowHandler } from "@/redux/reducers";
import { Button, Stack, Typography } from "@mui/material";

import { doc, updateDoc } from "firebase/firestore";

import React from "react";
import { toast } from "react-toastify";

const EditorTableView = ({
  editor,
  requestId,
}: {
  editor: string;
  requestId: string;
}) => {
  const dispatch = useAppDispatch();

  const team = useAppSelector((state) =>
    state.team.filter((el) => el.isEditor)
  );

  const [value, setValue] = React.useState("");

  const handleSubmit = async () => {
    try {
      // const docRef = doc(db, "requests", requestId);
      // await updateDoc(docRef, { editor: value });

      toast(`Succusffuly changed editor to ${value}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
      const member = team.find((el) => el.user === value);
      if (!member) {
        toast(`Error sending email to ${value} but editor was updated.`, {
          position: "bottom-left",
          theme: "colored",
          type: "success",
        });
      } else {
        await fetch("/api/mail", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            to: [member.email],
            text: `New Text Edit Text Task \nTask ID: ${requestId}`,
            subject: "IMP Studio New Edit Task",
          }),
        });
      }

      dispatch(setOpenRowHandler(false));
    } catch (error) {
      toast(`Error changing editor to ${value}`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
    }
  };

  return (
    <Stack gap={2}>
      <Typography>Originally Assigned To: {editor}</Typography>

      <CustomAutoComplete
        data={team.map((el) => ({ id: el.id, title: el.user }))}
        label="Member Name"
        height={100}
        fullWidth
        onChange={(value) => {
          if (!value) return setValue("");
          setValue(value.title);
        }}
      />

      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={editor === value || value.length === 0}
      >
        Submit
      </Button>
    </Stack>
  );
};

export default EditorTableView;
