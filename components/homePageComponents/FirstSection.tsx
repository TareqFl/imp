"use client";
import { Box, Button, Grid, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import CustomCard from "./firstSectionComps/CustomCard";
import { WhatsApp } from "@mui/icons-material";
import { contactUs} from "@/utils";
import VoiceSelectionGrid from "../TestCard";
import { useBreakpoints } from "../useBreakpoints";
const voiceData = [
  {
    name: "Audiobooks",
    gender: "Male",
    age: "30s",
    accent: "American",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/audioBook.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/khoudorAlKurdi/khoudor.wav",
    description: "Tell your story with a voice that keeps listeners hooked.",
  },
  {
    name: "IVR & On-Hold Messaging",
    gender: "Female",
    age: "20s",
    accent: "British",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/ivf.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/angieDarwish/E03.mp3",
    description:
      "Ensure a polished, professional first impression for your business.",
  },
  {
    name: "e-Learning & Corporate Training",
    gender: "Female",
    age: "40s",
    accent: "Spanish",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/training.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/rubaBirjawi/eng.wav",
    description:
      "Engage learners and boost retention with clear, professional narration.",
  },
  {
    name: "Film, TV & Podcasts",
    gender: "Female",
    age: "40s",
    accent: "Spanish",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/podcast.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/male/ibrahimSidani/tafakaro.mp3",
    description:
      "Create immersive experiences with expert voice acting and dialogue.",
  },
  {
    name: "Commercials & Marketing",
    gender: "Female",
    age: "40s",
    accent: "Spanish",
    imageUrl:
      "https://raw.githubusercontent.com/TareqFl/voiceOver/refs/heads/main/images/marketing.avif",
    src: "https://media.githubusercontent.com/media/TareqFl/voiceOver/refs/heads/main/female/roulaMikdashi/hasanAlKawas.mp3",
    description: "Deliver a compelling message that drives results.",
  },
];
const FirstSection = () => {
  const { isMobile } = useBreakpoints();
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
        sx={{
          flexDirection:isMobile? 'column':'row',
        }}
      >
        <Box
          flex={1}
          display={"flex"}
          flexDirection={"column"}
          alignItems={"start"}
          justifyContent={"center"}
          gap={2}
        >
          {!isMobile && (
            <Typography variant="h6" fontWeight={"bold"} alignSelf={"start"}>
              IMPC STUDIO: The Voice of Your Brand
            </Typography>
          )}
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
     {!isMobile &&      <Button
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              padding: "12px 48px",
              borderRadius: 2,
            }}
            onClick={contactUs}
            endIcon={<WhatsApp />}
          >
            <Typography fontWeight={"bold"}>Chat on Whatsapp</Typography>
          </Button>}
        </Box>

        <CustomCard data={voiceData[2]} index={1} />

        {isMobile &&     <Button
        fullWidth
            variant="contained"
            size="large"
            sx={{
              textTransform: "none",
              padding: "12px 48px",
              borderRadius: 2,
            }}
            onClick={contactUs}
            endIcon={<WhatsApp />}
          >
            <Typography fontWeight={"bold"}>Chat on Whatsapp</Typography>
          </Button>}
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
              Bring your projects to life with IMPC&apos;s all-in-one
              voice-over.
            </Typography>
          </Stack>
          <VoiceSelectionGrid />

          <Typography variant="h5" textAlign={"center"} fontWeight={"bold"}>
            Trusted by Companies globally
          </Typography>
        </Stack>
      </Paper>
    </Stack>
  );
};

export default FirstSection;
