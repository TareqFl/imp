"use client";
import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Menu, { MenuProps } from "@mui/material/Menu";
import { MenuItem, Divider, Button } from "@mui/material";

import { PROGRESS, RecieveRequestedText } from "@/const";
import { toast } from "react-toastify";
import { doc, updateDoc } from "firebase/firestore";
// import { db } from "@/firebase";

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "center",
      horizontal: "center",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "center",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    // width: 900,
    maxWidth: 950,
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

export default function TableMenu({
  title,
  docId,
  originalDoc,
}: {
  title: PROGRESS;
  docId: string;
  originalDoc: RecieveRequestedText;
}) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleUpdate = async (progress: PROGRESS) => {
    try {
      // if (originalDoc.assignedTo === "Not Assigned") {
      //   toast(`Not Updated! Assign a Team Member First`, {
      //     theme: "colored",
      //     type: "error",
      //     position: "bottom-left",
      //   });
      //   return;
      // }
      if (originalDoc.assignedTo.length === 0) {
        toast(`Not Updated! Assign a Team Member First`, {
          theme: "colored",
          type: "error",
          position: "bottom-left",
        });
        return;
      }
      // const docRef = doc(db, "requests", docId);

      // await updateDoc(docRef, { progress });

      toast(`${progress} Updated!`, {
        theme: "colored",
        type: "success",
        position: "bottom-left",
      });
      handleClose();
    } catch (error) {
      toast(`oops! Not Updated!`, {
        theme: "colored",
        type: "error",
        position: "bottom-left",
      });
    }
  };

  return (
    <React.Fragment>
      <Button
        id="demo-customized-button"
        aria-controls={open ? "demo-customized-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        variant="contained"
        disableElevation
        onClick={handleClick}
        // onMouseOver={handleClick}

        fullWidth
        color={
          title === "Denied"
            ? "error"
            : title === "Done"
            ? "success"
            : title === "In Progress"
            ? "warning"
            : title === "Pending"
            ? "info"
            : "primary"
        }
      >
        {title}
      </Button>
      <StyledMenu
        id="demo-customized-menu"
        MenuListProps={{
          "aria-labelledby": "demo-customized-button",
        }}
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        sx={{ marginTop: 2 }}
      >
        <MenuItem
          onClick={() => handleUpdate("Pending")}
          disableRipple
          sx={{
            width: 200,
            display: title === "Pending" ? "none" : "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          Pending
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => handleUpdate("Done")}
          disableRipple
          sx={{
            width: 200,
            display: title === "Done" ? "none" : "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          Done
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => handleUpdate("In Progress")}
          disableRipple
          sx={{
            width: 200,
            display: title === "In Progress" ? "none" : "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          In Progress
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => handleUpdate("Denied")}
          disableRipple
          sx={{
            width: 200,
            display: title === "Denied" ? "none" : "flex",
            flexDirection: "column",
            gap: 0.5,
          }}
        >
          Deny
        </MenuItem>
      </StyledMenu>
    </React.Fragment>
  );
}
