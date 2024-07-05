"use client";
import { Box, Grid, Stack, Typography } from "@mui/material";
import React from "react";
import CaustomCard from "./firstSectionComps/CustomCard";

const FirstSection = () => {
  return (
    <Stack direction={"row"} alignItems={"center"} justifyContent={"center"} gap={2}>
      <Box
        flex={1}
        display={"flex"}
        flexDirection={"column"}
        alignItems={"start"}
        justifyContent={"center"}
        gap={2}
      >
        <Typography variant="h6" fontWeight={'bold'} alignSelf={'start'}>
          AI Voice Generator: Most Realistic AI Text to Speech
        </Typography>
        <Typography variant="h3" fontWeight={"bold"} sx={{'span':{
            color:'#1976d2'
        }}}>
          Hyper realistic AI voice generator that <span>captivates</span> your audience
        </Typography>
        <Typography variant="body1">
          Join the over 2,000,000 users who love LOVO AI. Our award-winning
          voice generator and text to speech software is packed with 500+ voices
          in 100 languages. Create engaging videos with voice for marketing,
          training, social media, and more!
        </Typography>
      </Box>

      <Grid container flex={1} spacing={1}>
        {[1, 2, 3, 4, 5, 6].map((c, i) => {
          return (
            <Grid key={i} item>
              <CaustomCard index={i + 1} />
            </Grid>
          );
        })}
      </Grid>
    </Stack>
  );
};

export default FirstSection;
