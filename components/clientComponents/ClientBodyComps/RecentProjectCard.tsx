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
import { Box, Button } from "@mui/material";
import { PROGRESS } from "@/const";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setChatId, setCurrentChat } from "@/redux/reducers";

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

  const dispatch = useAppDispatch();
  const { allChats } = useAppSelector((state) => state.chats);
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
            <IconButton
              aria-label="settings"
              onClick={() => {
                const chats = allChats.find((el) => el.chatId === requestId);

                if (!chats) {
                  dispatch(setChatId(requestId));
                  dispatch(setCurrentChat([]));
                  router.push("/client/chat");
                  return;
                }
                dispatch(setChatId(requestId));
                dispatch(setCurrentChat(chats.chats));
                router.push("/client/chat");
              }}
            >
              <IoChatbubbles />
            </IconButton>
          </CustomTooltip>
        }
        title={<Button variant="text">{requestId.substring(0, 6)}</Button>}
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
