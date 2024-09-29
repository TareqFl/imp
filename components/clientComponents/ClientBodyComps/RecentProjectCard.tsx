import { Grid, Skeleton, Stack, Typography } from "@mui/material";
import React from "react";

const RecentProjectCard = () => {
  return (
    <Stack gap={4}>
      <Typography variant="body1">Recent Projects</Typography>

      <Grid container spacing={2}>
        <Grid item>
          <Skeleton variant="rounded" width={210} height={118} />
        </Grid>
      </Grid>
    </Stack>
  );
};

export default RecentProjectCard;
