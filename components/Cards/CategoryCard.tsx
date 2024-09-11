import { CategoryType } from "@/const";
import { Button, Paper, Stack, Typography } from "@mui/material";
import React from "react";

const CategoryCard = ({ category, id }: CategoryType) => {
  return (
    <Paper
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "center",
        borderRadius: 2,
      }}
    >
      <Typography>{category}</Typography>
      <Stack direction={"row"} alignItems={"center"} gap={4}>
        <Button variant="contained">Edit</Button>
        <Button variant="contained" color="error">
          delete
        </Button>
      </Stack>
    </Paper>
  );
};

export default CategoryCard;
