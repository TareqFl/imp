import { Box } from "@mui/material";
import React, { useRef } from "react";

const NoteTableViewer = ({ note }: { note: string }) => {
  const boxRef = useRef<HTMLDivElement>(null);

  const handleInput = () => {
    const updatedText = boxRef.current?.innerText;
    console.log("Updated text:", updatedText);
  };

  return (
    <Box
      ref={boxRef}
      contentEditable
      sx={{
        maxHeight: 400,
        overflowY: "scroll",
      }}
      onInput={handleInput}
    >
      {note}
    </Box>
  );
};

export default NoteTableViewer;
