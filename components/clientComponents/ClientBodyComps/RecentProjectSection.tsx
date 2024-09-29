import { useAppSelector } from "@/redux/hooks";
import { Grid, Skeleton, Stack, Typography } from "@mui/material";
import React from "react";
import RecentProjectCard from "./RecentProjectCard";

const RecentProjectSection = () => {
  const { filterClientsRequests } = useAppSelector(
    (state) => state.clientsRequests
  );

  return (
    <Stack gap={4}>
      <Typography variant="body1">Recent Projects</Typography>

      <Grid container spacing={2}>
        {filterClientsRequests.length > 0 ? (
          filterClientsRequests.map((el, idx) => {
            return (
              <Grid key={idx} item>
                <RecentProjectCard
                  requestId={el.id.substring(0, 6)}
                  text={el.text.substring(0, 6)}
                  progress={el.progress}
                />
              </Grid>
            );
          })
        ) : (
          <Grid item>
            <Skeleton variant="rounded" width={210} height={118} />
          </Grid>
        )}
      </Grid>
    </Stack>
  );
};

export default RecentProjectSection;
