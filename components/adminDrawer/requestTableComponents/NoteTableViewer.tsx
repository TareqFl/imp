import CustomTooltip from "@/components/CustomTooltip";
// import { db } from "@/firebase";
import { logoColor } from "@/theme";
import { Button, IconButton, Stack, TextField, Tooltip } from "@mui/material";
import { doc, updateDoc } from "firebase/firestore";
import React from "react";
import { FaPaste } from "react-icons/fa";
import { RxReset } from "react-icons/rx";
import { toast } from "react-toastify";

const NoteTableViewer = ({
  originalText,
  requestId,
}: {
  originalText: string;
  requestId: string;
}) => {
  const [note, setNote] = React.useState(originalText);
  const [disabled, setDisabled] = React.useState(true);

  const handleReset = () => setNote((prev) => (prev = originalText));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const {
      currentTarget: { value },
    } = e;
    setNote((prev) => (prev = value));
  };

  const handleUpdate = async () => {
    try {
      // const requestRef = doc(db, "requests", requestId);

      // await updateDoc(requestRef, {
      //   note,
      // });
      toast("Note updated", {
        position: "bottom-left",
        type: "success",
        theme: "colored",
      });
    } catch (error) {
      toast("Failed to update Note", {
        position: "bottom-left",
        type: "error",
        theme: "colored",
      });
    }
  };

  const pasteTextFromClipboard = async () => {
    try {
      const paste = await navigator.clipboard.readText();
      setNote(paste);
    } catch (err) {
      toast("Failed to read clipboard contents: ", {});
    }
  };

  React.useEffect(() => {
    if (originalText === note) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [note]);
  return (
    <>
      <Stack direction={"row"} alignItems={"center"} justifyContent={"end"}>
        <CustomTooltip title="Paste text">
          <IconButton onClick={pasteTextFromClipboard}>
            <FaPaste color={logoColor} />
          </IconButton>
        </CustomTooltip>
        <CustomTooltip title="Updates the text to a new corrected note">
          <span>
            <Button disabled={disabled} onClick={handleUpdate}>
              Update
            </Button>
          </span>
        </CustomTooltip>
        <CustomTooltip title="resets your edit to original client note">
          <span>
            <IconButton disabled={disabled} onClick={handleReset}>
              <RxReset size={16} color={disabled ? "gray" : logoColor} />
            </IconButton>
          </span>
        </CustomTooltip>
      </Stack>
      <TextField
        contentEditable
        label="Client Note"
        sx={{
          width: "100%",
        }}
        rows={8}
        multiline
        value={note}
        onChange={handleChange}
      />
    </>
  );
};

export default NoteTableViewer;
