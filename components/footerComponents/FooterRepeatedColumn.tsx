import { Divider, Stack, Typography } from "@mui/material";
import React from "react";

const FooterRepeatedColumn = ({
  title,
  items,
}: {
  title: string;
  items: Array<string>;
}) => {
  return (
    <Stack>
      <Typography variant="h3" fontWeight={"600"} fontSize={16}>
        {title}
      </Typography>
      <Divider sx={{ width: 200, mt: 2 }} />
      <Stack gap={2}>
        {items.map((e,i) => (
          <Typography key={i}>{e}</Typography>
        ))}
      </Stack>
    </Stack>
  );
};

export default FooterRepeatedColumn;
