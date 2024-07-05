"use client";
import { Box, Button, Grid, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import CustomCard from "./firstSectionComps/CustomCard";

const FirstSection = () => {
  return (
    <Stack gap={10}>
      <Box sx={{ position: "absolute", left: 0, right: 0, zIndex: -1 }}>
        <video
          autoPlay
          loop
          muted
          playsInline
          width={"100%"}
          poster="https://d1louvruny2caa.cloudfront.net/home_assets/intro-section-background-230410.webp"
        >
          <source
            src="https://d1louvruny2caa.cloudfront.net/home_assets/intro-section-background-230410.mp4"
            type="video/mp4"
          />
        </video>
      </Box>
      <Stack
        direction={"row"}
        alignItems={"center"}
        justifyContent={"center"}
        gap={2}
      >
        <Box
          flex={1}
          display={"flex"}
          flexDirection={"column"}
          alignItems={"start"}
          justifyContent={"center"}
          gap={2}
        >
          <Typography variant="h6" fontWeight={"bold"} alignSelf={"start"}>
            AI Voice Generator: Most Realistic AI Text to Speech
          </Typography>
          <Typography
            variant="h3"
            fontWeight={"bold"}
            sx={{
              span: {
                color: "#1976d2",
              },
            }}
          >
            Hyper realistic AI voice generator that <span>captivates</span> your
            audience
          </Typography>
          <Typography variant="body1">
            Join the over 2,000,000 users who love LOVO AI. Our award-winning
            voice generator and text to speech software is packed with 500+
            voices in 100 languages. Create engaging videos with voice for
            marketing, training, social media, and more!
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              padding: "12px 48px",
              borderRadius: 2,
            }}
          >
            <Typography fontWeight={"bold"}>Start now for free</Typography>
          </Button>
        </Box>

        <Grid container flex={1} spacing={2}>
          {[1, 2, 3, 4, 5, 6].map((c, i) => (
            <Grid key={i} item xs={4}>
              <CustomCard index={i + 1} />
            </Grid>
          ))}
        </Grid>
      </Stack>
      <Paper
        sx={{
          backgroundColor: "rgba(233,248,251,0.5)",
          borderRadius: 20,
          padding: 8,
        }}
      >
        <Stack
          alignItems={"center"}
          justifyContent={"center"}
          gap={10}
          flex={1}
        >
          <Stack>
            <Typography variant="h5" textAlign={"center"}>
              Create and edit videos effortlessly
            </Typography>
            <Typography variant="h5" textAlign={"center"}>
              with Genny’s all-in-one voice and video editing platform.
            </Typography>
          </Stack>
          <Typography
            variant="h1"
            fontWeight={"bold"}
            color={"#279edc"}
            fontSize={"10rem"}
          >
            2,000,000+
          </Typography>
          <Typography variant="h5" textAlign={"center"} fontWeight={"bold"}>
            Trusted by professionals & creatives globally
          </Typography>
        </Stack>
      </Paper>
    </Stack>
  );
};

export default FirstSection;