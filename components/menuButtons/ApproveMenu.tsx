import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Menu, { MenuProps } from "@mui/material/Menu";
import { MenuItem, Button, Typography } from "@mui/material";

import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/firebase";
import { toast } from "react-toastify";
import { TApprove } from "@/const";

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
}: {
  approved: TApprove;
  requestId: string;
}) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleUpdate = async (v: TApprove) => {
    try {
      const washingtonRef = doc(db, "requests", requestId);

      if (v === "Approved") {
        await updateDoc(washingtonRef, {
          approved: v,
          progress: "In Progress",
        });
      }
      if (v === "On Hold") {
        await updateDoc(washingtonRef, {
          approved: v,
          progress: "Pending",
        });
      }
      if (v === "Denied") {
        await updateDoc(washingtonRef, {
          approved: v,
          progress: "Denied",
        });
      }
      toast("Client Request Approved Sending to Team", {
        position: "bottom-left",
        type: "success",
        theme: "colored",
      });
      handleClose();
    } catch (error) {
      toast("Failed to make an action", {
        position: "bottom-left",
        type: "error",
        theme: "colored",
      });
      handleClose();
    }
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
      >
        <Typography flex={1}>{approved}</Typography>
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
          onClick={() => handleUpdate("Approved")}
          disableRipple
          sx={{ gap: 2 }}
        >
          Approve
        </MenuItem>
        <MenuItem
          onClick={() => handleUpdate("On Hold")}
          disableRipple
          sx={{ gap: 2 }}
        >
          On Hold
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleUpdate("Denied");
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
