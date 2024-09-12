import { CategoryType } from "@/const";
import { db } from "@/firebase";
import { Button, Paper, Stack, Typography } from "@mui/material";
import { deleteDoc, doc } from "firebase/firestore";
import React from "react";
import { toast } from "react-toastify";

const CategoryCard = ({ category, id }: CategoryType) => {
  async function handleDelete() {
    try {
      const docRef = doc(db, "categories", id);
      await deleteDoc(docRef);
      toast(`${category} deleted succussfully`, {
        position: "bottom-left",
        theme: "colored",
        type: "success",
      });
    } catch (error) {
      toast(`${category}  failed to be deleted`, {
        position: "bottom-left",
        theme: "colored",
        type: "error",
      });
    }
  }

  return (
    <Paper
      variant="outlined"
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "center",
        borderRadius: 2,
        padding: 1,
      }}
    >
      <Typography>{category}</Typography>
      <Stack direction={"row"} alignItems={"center"} gap={4}>
        <Button variant="contained">Edit</Button>
        <Button variant="contained" color="error" onClick={handleDelete}>
          delete
        </Button>
      </Stack>
    </Paper>
  );
};

export default CategoryCard;
