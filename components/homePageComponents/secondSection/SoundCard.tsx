"use client";
import { DummyCard } from "@/components/drawer/const";
import { PlayArrow } from "@mui/icons-material";
import { IconButton, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import { FaPlay } from "react-icons/fa";
import { IoPlay } from "react-icons/io5";
import Flag from "react-world-flags";

const SoundCard = ({
  category,
  code,
  lang,
  language,
  name,
  sex,
}: DummyCard) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <Paper
      elevation={hovered ? 4 : 0}
      sx={{
        height: 75,
        width: 250,
        backgroundColor: "rgba(239,239,239,0.8)",
        marginTop: 1,
        borderRadius: 4,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: 1,
        paddingRight: 1,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* <Fab size="medium" sx={{ fontSize: 10 }}>
        Female
      </Fab> */}
      <Paper
        variant="outlined"
        sx={{
          width: 48,
          height: 48,
          borderRadius: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
        }}
      >
        {sex}
      </Paper>
      <Stack flex={1} flexDirection={"column"}>
        <Typography ml={1}>{name}</Typography>
        <Stack
          flexDirection={"row"}
          alignItems={"center"}
          justifyContent={"space-between"}
          paddingLeft={1}
          paddingRight={1}
        >
          <Paper
            variant="outlined"
            sx={{ paddingLeft: 0.5, paddingRight: 0.5 }}
          >
            <Typography fontSize={12}>{category}</Typography>
          </Paper>
          <Paper
            variant="outlined"
            sx={{ paddingLeft: 0.2, paddingRight: 0.2 }}
          >
            <Stack
              flexDirection={"row"}
              alignItems={"center"}
              justifyContent={"center"}
              gap={0.5}
            >
              <Typography fontSize={10} fontWeight={0}>
                {language} {lang}
              </Typography>

              <Flag code={code} height={10} width={10} />
            </Stack>
          </Paper>
        </Stack>
      </Stack>
      <IconButton size="small">
        {/* <FaPlay fill="#303030" /> */}
        <IoPlay fill="#303030" />
      </IconButton>
    </Paper>
  );
};

export default SoundCard;
