import * as React from "react";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";

import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { IoChatbubbles } from "react-icons/io5";
import CustomTooltip from "@/components/CustomTooltip";
import { GraphicEqOutlined } from "@mui/icons-material";
import { AiFillDelete, AiTwotoneDelete } from "react-icons/ai";
import { Button } from "@mui/material";
import { PROGRESS } from "@/const";

export default function RecentProjectCard({
  requestId,
  text,
  progress,
}: {
  requestId: string;
  text: string;
  progress: PROGRESS;
}) {
  return (
    <Card sx={{ width: 345, height: 200 }}>
      <CardHeader
        avatar={
          <CustomTooltip title="Listen to audio">
            <IconButton>
              <GraphicEqOutlined />
            </IconButton>
          </CustomTooltip>
        }
        action={
          <CustomTooltip title="Chat with the team">
            <IconButton aria-label="settings">
              <IoChatbubbles />
            </IconButton>
          </CustomTooltip>
        }
        title={requestId}
      />

      <CardContent>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {text}...
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <Button variant="contained" sx={{ textTransform: "none" }}>
          Open
        </Button>
        <IconButton
          aria-label="share"
          sx={{ ml: "auto" }}
          disabled={progress === "Pending" || progress === "In Progress"}
        >
          <AiTwotoneDelete />
        </IconButton>
      </CardActions>
    </Card>
  );
}
