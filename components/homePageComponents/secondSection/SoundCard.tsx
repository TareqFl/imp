import { Fab, Paper, Stack } from "@mui/material";
import React from "react";

const SoundCard = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        height: 100,
        width: 250,
        backgroundColor: "rgba(239, 239, 239,0.5)",
        marginTop: 1,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
      }}
    >
      <audio src="" controls style={{ width: "100%", borderRadius: 0 }} />
      <Stack
        flex={1}
        flexDirection={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        paddingLeft={2}
        paddingRight={2}
      >
        <Fab variant="extended" size="small">
          Happy
        </Fab>
        <Fab variant="extended" size="small">
          Female
        </Fab>
        <Fab variant="extended" size="small">
          AR
        </Fab>
      </Stack>
    </Paper>
  );
};

export default SoundCard;
