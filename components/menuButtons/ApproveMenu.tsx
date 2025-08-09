import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Menu, { MenuProps } from "@mui/material/Menu";
import { MenuItem, Button, Typography, CircularProgress } from "@mui/material";

import { doc, updateDoc } from "firebase/firestore";
// import { db } from "@/firebase";
import { toast } from "react-toastify";
import { TApprove } from "@/const";
import { useAppSelector } from "@/redux/hooks";

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "left",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "left",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color:
      theme.palette.mode === "light"
        ? "rgb(55, 65, 81)"
        : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        ),
      },
    },
  },
}));

export default function ApproveMenu({
  requestId,
  approved,
  member,
}: {
  approved: TApprove;
  requestId: string;
  member: Array<string>;
}) {
  const team = useAppSelector((state) => state.team);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const [isLoading, setIsLoading] = React.useState(false);

  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleUpdate = async (v: TApprove) => {
    // try {
    //   handleClose();
    //   setIsLoading(true);
    //   const washingtonRef = doc(db, "requests", requestId);

    //   if (v === "Approved") {
    //     await updateDoc(washingtonRef, {
    //       approved: v,
    //       progress: "In Progress",
    //     });
    //     const to = [] as Array<string>;
    //     for (const m of member) {
    //       for (const m2 of team) {
    //         if (m === m2.user) {
    //           to.push(m2.email);
    //         }
    //       }
    //     }

    //     await fetch("/api/mail", {
    //       method: "POST",
    //       headers: {
    //         "Content-Type": "application/json",
    //       },
    //       body: JSON.stringify({
    //         to,
    //         text: `New Task!, \nTask ID: ${requestId}`,
    //         subject: "IMP Studio New Task",
    //       }),
    //     });
    //   }
    //   if (v === "On Hold") {
    //     await updateDoc(washingtonRef, {
    //       approved: v,
    //       progress: "Pending",
    //     });
    //   }
    //   if (v === "Denied") {
    //     await updateDoc(washingtonRef, {
    //       approved: v,
    //       progress: "Denied",
    //     });
    //   }
    //   toast("Client Request Approved Sending to Team", {
    //     position: "bottom-left",
    //     type: "success",
    //     theme: "colored",
    //   });
    //   handleClose();
    // } catch (error) {
    //   toast("Failed to make an action", {
    //     position: "bottom-left",
    //     type: "error",
    //     theme: "colored",
    //   });
    //   handleClose();
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return (
    <div style={{ flex: 1 }}>
      <Button
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="contained"
        disableElevation
        onClick={handleClick}
        sx={{ textTransform: "none" }}
        color={
          approved === "Approved"
            ? "success"
            : approved === "Denied"
            ? "error"
            : "info"
        }
        fullWidth
        disabled={isLoading}
      >
        <Typography flex={1}>
          {isLoading ? <CircularProgress size={20} /> : approved}
        </Typography>
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose()}
      >
        <MenuItem
          onClick={() => {
            if (approved !== "Approved") handleUpdate("Approved");
          }}
          disableRipple
          sx={{ gap: 2 }}
        >
          Approve
        </MenuItem>
        <MenuItem
          onClick={() => {
            if (approved !== "On Hold") handleUpdate("On Hold");
          }}
          disableRipple
          sx={{ gap: 2 }}
        >
          On Hold
        </MenuItem>
        <MenuItem
          onClick={() => {
            if (approved !== "Denied") handleUpdate("Denied");
          }}
          disableRipple
          sx={{ gap: 2 }}
        >
          Deny
        </MenuItem>
      </StyledMenu>
    </div>
  );
}
