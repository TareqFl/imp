import CustomTooltip from "@/components/CustomTooltip";
// import { db } from "@/firebase";
import { logoColor } from "@/theme";
import { Button, IconButton, Stack, TextField, Tooltip } from "@mui/material";
import { doc, updateDoc } from "firebase/firestore";
import React from "react";
import { FaPaste } from "react-icons/fa";
import { RxReset } from "react-icons/rx";
import { toast } from "react-toastify";

const TextTableViewer = ({
  originalText,
  requestId,
}: {
  originalText: string;
  requestId: string;
}) => {
  const [text, setText] = React.useState(originalText);
  const [disabled, setDisabled] = React.useState(true);

  const handleReset = () => setText((prev) => (prev = originalText));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const {
      currentTarget: { value },
    } = e;
    setText((prev) => (prev = value));
  };

  const handleUpdate = async () => {
    try {
      // const washingtonRef = doc(db, "requests", requestId);

      // await updateDoc(washingtonRef, {
      //   text,
      // });
      toast("Text updated", {
        position: "bottom-left",
        type: "success",
        theme: "colored",
      });
    } catch (error) {
      toast("Failed to update Text", {
        position: "bottom-left",
        type: "error",
        theme: "colored",
      });
    }
  };

  const pasteTextFromClipboard = async () => {
    try {
      const paste = await navigator.clipboard.readText();
      setText(paste);
    } catch (err) {
      toast("Failed to read clipboard contents: ", {});
    }
  };

  React.useEffect(() => {
    if (originalText === text) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [text]);
  return (
    <>
      <Stack direction={"row"} alignItems={"center"} justifyContent={"end"}>
        <CustomTooltip title="Paste text">
          <IconButton onClick={pasteTextFromClipboard}>
            <FaPaste color={logoColor} />
          </IconButton>
        </CustomTooltip>
        <CustomTooltip title="Updates the text to a new corrected text">
          <span>
            <Button disabled={disabled} onClick={handleUpdate}>
              Update
            </Button>
          </span>
        </CustomTooltip>
        <CustomTooltip title="resets your edit to original client text">
          <span>
            <IconButton disabled={disabled} onClick={handleReset}>
              <RxReset size={16} color={disabled ? "gray" : logoColor} />
            </IconButton>
          </span>
        </CustomTooltip>
      </Stack>
      <TextField
        contentEditable
        label="Client Text"
        sx={{
          width: "100%",
        }}
        rows={8}
        multiline
        value={text}
        onChange={handleChange}
      />
    </>
  );
};

export default TextTableViewer;
