import { Box } from "@mui/material";
import React from "react";

const TextTableViewer = ({ text }: { text: string }) => {
  const boxRef = React.useRef<HTMLDivElement>(null);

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
      {text}
    </Box>
  );
};

export default TextTableViewer;
