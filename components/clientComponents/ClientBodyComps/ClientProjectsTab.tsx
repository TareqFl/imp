import { Stack } from "@mui/material";
import React from "react";
import NewProjectCard from "./NewProjectCard";
import RecentProjectSection from "./RecentProjectSection";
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
          <RecentProjectSection />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ClientProjectsTab;
