import { Stack } from "@mui/material";
import React from "react";
import NewProjectCard from "./NewProjectCard";
import RecentProjectCard from "./RecentProjectCard";

const ClientProjectsTab = () => {
  return (
    <Stack gap={4}>
      <NewProjectCard />

      <Stack>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <RecentProjectCard />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ClientProjectsTab;
