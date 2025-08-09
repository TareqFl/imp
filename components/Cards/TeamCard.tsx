import { TeamMember } from "@/const";
// import { db } from "@/firebase";
import { useAppDispatch } from "@/redux/hooks";
import { setManagementModal } from "@/redux/reducers";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { deleteDoc, doc } from "firebase/firestore";
import React from "react";
import { IconType } from "react-icons";
import { FaFemale, FaMale } from "react-icons/fa";
import { toast } from "react-toastify";

const TeamCard = ({
  member,
  onDelete,
}: {
  member: TeamMember;
  onDelete: () => void;
}) => {
  const dispatch = useAppDispatch();
  const { email, isAdmin, user, human, id } = member;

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

  const handleDelete = async () => {
    try {
      // const docRef = doc(db, "members", id);
      // await deleteDoc(docRef);
      onDelete();
      toast("Succussfully deleted member", {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
    } catch (error) {
      toast("Could not delete member please try again", {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  };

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
        <Button
          fullWidth
          variant="contained"
          onClick={() =>
            dispatch(
              setManagementModal({
                id,
                open: true,
                type: "team",
              })
            )
          }
        >
          Edit
        </Button>
        <Button
          fullWidth
          variant="contained"
          color="error"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </Stack>
    </Paper>
  );
};

export default TeamCard;
