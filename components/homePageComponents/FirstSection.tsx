"use client";
import { Box, Button, Grid, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import CustomCard from "./firstSectionComps/CustomCard";
import { WhatsApp } from "@mui/icons-material";
import { contactUs } from "@/utils";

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
            IMPC STUDIO: The Voice of Your Brand
          </Typography>
          <Typography
            variant="h3"
            fontWeight={"bold"}
            sx={{
              span: {
                color: "#1976d2",
                textTransform: "uppercase",
              },
            }}
            component={"div"}
          >
            Captivate your audience with the <span>Best voice</span>.
          </Typography>
          <Typography variant="body1">
            At IMPC STUDIO, we believe a powerful voice is the key to an
            unforgettable message. Our amazing audio services bring your content
            to life with a diverse roster of professional voice talents. We
            offer a full spectrum of voiceover solutions for every need. Make
            engaging videos with voice for marketing, training, social media,
            and more!
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              padding: "12px 48px",
              borderRadius: 2,
            }}
            onClick={contactUs}
            endIcon={<WhatsApp/>}
          >
            <Typography fontWeight={"bold"}>Chat on Whatsapp</Typography>
          </Button>
        </Box>

        <Grid container flex={1} spacing={2}>
          {[1, 2, 3, 4, 5, 6].map((c, i) => (
            <Grid key={i} item xs={4}>
              <CustomCard index={c} />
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
             Make and Edit Voice Overs Effortlessly
            </Typography>
            <Typography variant="h5" textAlign={"center"}>
           Bring your projects to life with IMPC&apos;s all-in-one voice-over.

            </Typography>
          </Stack>
          <Typography
            variant="h1"
            fontWeight={"bold"}
            color={"#279edc"}
            fontSize={"10rem"}
          >
            800+
          </Typography>
          <Typography variant="h5" textAlign={"center"} fontWeight={"bold"}>
            Trusted by Companies & artists globally
          </Typography>
        </Stack>
      </Paper>
    </Stack>
  );
};

export default FirstSection;
