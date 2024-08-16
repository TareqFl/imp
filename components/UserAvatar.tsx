"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { signOutUser } from "@/redux/reducers";
import {
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import { User } from "firebase/auth";
import React from "react";

const UserAvatar = () => {
  const dispatch = useAppDispatch();
  const userString = useAppSelector((state) => state.user);

  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  );

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const settings = ["Logout"];
  if (userString === null) {
    return <></>;
  }

  const user = JSON.parse(userString ? userString : "") as User;
  return (
    <Box sx={{ flexGrow: 0 }}>
      <Tooltip title="Open settings">
        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
          {user.photoURL === null ? (
            <Avatar>{user.displayName![0] as string}</Avatar>
          ) : (
            <Avatar alt={user.displayName as string} src={user.photoURL} />
          )}
        </IconButton>
      </Tooltip>
      <Menu
        sx={{ mt: "45px" }}
        id="menu-appbar"
        anchorEl={anchorElUser}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={Boolean(anchorElUser)}
        onClose={handleCloseUserMenu}
      >
        {settings.map((setting) => (
          <MenuItem
            key={setting}
            onClick={handleCloseUserMenu}
            onClickCapture={() => dispatch(signOutUser())}
          >
            <Typography textAlign="center">{setting}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default UserAvatar;
