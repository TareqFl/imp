import { TeamMember } from "@/const";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import React from "react";
import { IconType } from "react-icons";
import { FaFemale, FaMale } from "react-icons/fa";

const TeamCard = ({ member }: { member: TeamMember }) => {
  const { email, isAdmin, user, human } = member;

  const RepeatedRow = ({
    title1,
    title2,
    Icon,
  }: {
    title1: string;
    title2: string;
    Icon?: React.ReactNode;
  }) => (
    <Stack
      flexDirection="row"
      alignItems={"center"}
      justifyContent={"space-between"}
      flexWrap="wrap"
    >
      <Typography>{title1}</Typography>
      <Box flex={1} />
      <Typography>{title2}</Typography>
      {Icon}
    </Stack>
  );

  return (
    <Paper
      variant="outlined"
      sx={{
        display: "flex",
        flexDirection: "column",
        width: 300,
        padding: 1,
        gap: 2,
      }}
    >
      <RepeatedRow
        title1="Username"
        title2={user}
        Icon={
          human === "Male" ? (
            <FaMale size={24} color="#1E90FF " />
          ) : (
            <FaFemale size={24} color="#FF69B4" />
          )
        }
      />
      <RepeatedRow title1="Email" title2={email} />
      <RepeatedRow title1="Is Admin" title2={isAdmin ? "Yes" : "No"} />
      <Stack direction="row" alignItems={"center"} gap={2}>
        <Button fullWidth variant="contained">
          Edit
        </Button>
        <Button fullWidth variant="contained" color="error">
          Delete
        </Button>
      </Stack>
    </Paper>
  );
};

export default TeamCard;
