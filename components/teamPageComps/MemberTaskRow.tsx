import { RecieveRequestedText } from "@/const";
import { Button, Stack } from "@mui/material";
import React from "react";

const MemberTaskRow = (props: RecieveRequestedText) => {
  return (
    <Stack direction="row" alignItems="center" gap={2}>
      {Object.keys(props).map((el, index) => (
        <Button key={index} variant="contained" fullWidth>
          {/* {el}:{props[el as keyof RecieveRequestedText]} */}
          must fix
        </Button>
      ))}
    </Stack>
  );
};

export default MemberTaskRow;
