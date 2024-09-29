"use client";
import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ClientMessagesTab from "./ClientMessagesTab";
import ClientProjectsTab from "./ClientProjectsTab";
import { Badge } from "@mui/material";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function ClientTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "background.paper" }}>
      
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="My Workspace" {...a11yProps(0)} />
          <Tab
            label={`Messages`}
            {...a11yProps(1)}
            icon={
              <Badge badgeContent={1} color="primary">
                <Box ml={1} />
              </Badge>
            }
            iconPosition="end"
          />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <ClientProjectsTab />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <ClientMessagesTab />
      </CustomTabPanel>
    </Box>
  );
}
