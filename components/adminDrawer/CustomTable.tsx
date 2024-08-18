"use client";
import * as React from "react";
import { RecieveRequestedText } from "@/const";
import {
  Button,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import CustomModal from "../CustomModal";

import { useAppSelector } from "@/redux/hooks";
import { FaEye } from "react-icons/fa";
import { logoColor } from "@/theme";
import { FaDeleteLeft } from "react-icons/fa6";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "@/firebase";
import { toast } from "react-toastify";
import TableMenu from "../menuButtons/TableMenu";

interface Column {
  id: keyof RecieveRequestedText | "action";
  label: string;
  minWidth?: number;
  width?: number;
  align?: "right" | "center" | "left" | "inherit" | "justify";
  variant?: "body" | "footer" | "head";
  format?: (value: number) => string;
  sortable?: boolean;
}

const columns: readonly Column[] = [
  { id: "client", label: "Client" },
  { id: "language", label: "Language" },
  { id: "text", label: "Text" },
  { id: "theme", label: "Event Type" },
  { id: "human", label: "Voice Type" },
  { id: "assignedTo", label: "Assigned To" },
  { id: "progress", label: "Progress" },
  { id: "note", label: "Note" },
  { id: "date", label: "Date" },
  { id: "action", label: "Action" },
];

export default function PanelTable() {
  const clientsRequests = useAppSelector((state) => state.clientsRequests);

  // const [rows, setRows] = React.useState<Array<Data>>([]);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const [open, setOpen] = React.useState(false);
  const [delete_, setDelete] = React.useState({
    toDelete: false,
    deleteId: "",
  });
  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, "requests", id));
      setDelete({ deleteId: "", toDelete: false });
      toast("Deleted!", {
        theme: "colored",
        type: "success",
        position: "bottom-left",
      });
    } catch (error) {
      toast("Oops! something went wrong, please try again", {
        theme: "colored",
        type: "error",
        position: "bottom-left",
      });
    }
  };
  return (
    <Paper variant="outlined" sx={{ width: "100%", overflow: "hidden" }}>
      <CustomModal
        open={delete_.toDelete}
        onClose={() => setDelete((prev) => ({ ...delete_, toDelete: !prev }))}
      >
        <Typography>Are you sure you want to delete this request?</Typography>
        <Stack
          direction={"row"}
          alignItems={"center"}
          justifyContent={"center"}
          gap={4}
          mt={2}
        >
          <Button
            variant="contained"
            color="error"
            onClick={() => handleDelete(delete_.deleteId)}
          >
            Yes
          </Button>
          <Button
            variant="contained"
            onClick={() => setDelete({ deleteId: "", toDelete: false })}
          >
            Cancel
          </Button>
        </Stack>
      </CustomModal>
      <CustomModal open={open} onClose={() => setOpen((prev) => !prev)}>
        <Typography id="transition-modal-title" variant="h6" component="h2">
          You can change assigned team member for this request and edit the
          whole request through this panel.
        </Typography>
        <Typography id="transition-modal-description" sx={{ mt: 2 }}>
          change team Marwa, Sara, Ahmad, Khalid...etc accept, deny client
          request... check project progress.
        </Typography>
      </CustomModal>
      <TableContainer sx={{ height: 660 }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ minWidth: column.minWidth }}
                  variant={column.variant}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {clientsRequests
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                // access row id through typedRow
                const typedRow = row as RecieveRequestedText; // Cast row to RecieveRequestedText
                return (
                  <TableRow
                    hover
                    role="checkbox"
                    tabIndex={-1}
                    key={row.client}
                  >
                    {columns.map((column) => {
                      const value =
                        typedRow[column.id as keyof RecieveRequestedText];

                      return (
                        <TableCell key={column.id} align={column.align}>
                          {column.id === "text" ? (
                            <Button
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {value.substring(0, 8)}...
                            </Button>
                          ) : column.id === "note" ? (
                            <Button
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {value.substring(0, 8)}...
                            </Button>
                          ) : column.id === "theme" ? (
                            <Button
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {value.substring(0, 8)}...
                            </Button>
                          ) : column.id === "assignedTo" ? (
                            <Button
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {value}
                            </Button>
                          ) : column.id === "action" ? (
                            <Stack direction={"row"} alignItems={"center"}>
                              <IconButton
                                onClick={() => setOpen((prev) => (prev = true))}
                              >
                                <FaEye color={logoColor} />
                              </IconButton>
                              <IconButton
                                onClick={() =>
                                  setDelete({
                                    deleteId: typedRow.id,
                                    toDelete: true,
                                  })
                                }
                              >
                                <FaDeleteLeft color="#d32f2e" />
                              </IconButton>
                            </Stack>
                          ) : column.id === "date" ? (
                            <Typography>{value}</Typography>
                          ) : column.id === "progress" ? (
                            <Button
                              fullWidth
                              variant="contained"
                              color={
                                row.progress === "Denied"
                                  ? "error"
                                  : row.progress === "Done"
                                  ? "success"
                                  : row.progress === "In Progress"
                                  ? "warning"
                                  : row.progress === "Pending"
                                  ? "info"
                                  : "primary"
                              }
                            >
                              {value}
                            </Button>
                            // <TableMenu
                            //   title={row.progress}
                            //   docId={typedRow.id}
                            //   originalDoc={typedRow}
                            // />
                          ) : (
                            (value as React.ReactNode)
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={clientsRequests.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
