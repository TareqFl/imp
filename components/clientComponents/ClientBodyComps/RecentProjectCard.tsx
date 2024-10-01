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
import { AiTwotoneDelete } from "react-icons/ai";
import { Box, Button, Paper } from "@mui/material";
import { PROGRESS } from "@/const";
import { useRouter } from "next/navigation";

export default function RecentProjectCard({
  requestId,
  text,
  progress,
}: {
  requestId: string;
  text: string;
  progress: PROGRESS;
}) {
  const router = useRouter();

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
        title={<Button variant="text">{requestId}</Button>}
      />

      <CardContent>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {text}...
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <Button
          variant="text"
          sx={{ textTransform: "none" }}
          onClick={() => router.push("/client/project")}
        >
          Open
        </Button>

        <Button variant="outlined" sx={{ ml: "auto" }}>
          {progress}
        </Button>

        <Box sx={{ ml: "auto" }}>
          <CustomTooltip title="Request to delete project">
            <IconButton aria-label="share" sx={{ ml: "auto" }}>
              <AiTwotoneDelete />
            </IconButton>
          </CustomTooltip>
        </Box>
      </CardActions>
    </Card>
  );
}
