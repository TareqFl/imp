//If Someone Said
"use client";
import * as React from "react";
import { Column, RecieveRequestedText, TApprove, TDocKeyView } from "@/const";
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
  Typography,
} from "@mui/material";

import CustomModal from "../../CustomModals.tsx/CustomModal";

import { useAppSelector } from "@/redux/hooks";

import { FaDeleteLeft } from "react-icons/fa6";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "@/firebase";
import { toast } from "react-toastify";
import ParentDocKeyViewer from "./ParentDocKeyViewer";
import { MdOutlinePendingActions } from "react-icons/md";
import { RiProgress5Line } from "react-icons/ri";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { ImCancelCircle } from "react-icons/im";
import ApproveMenu from "@/components/menuButtons/ApproveMenu";

const columns: readonly Column[] = [
  { id: "client", label: "Client" },
  { id: "language", label: "Language" },
  { id: "text", label: "Text" },
  { id: "theme", label: "Event Type" },
  { id: "category", label: "Category" },
  { id: "assignedTo", label: "Assigned To" },
  { id: "progress", label: "Progress" },
  { id: "note", label: "Note" },
  { id: "date", label: "Date" },
  { id: "action", label: "Action" },
];

export default function RequestsTable() {
  const clientsRequests = useAppSelector((state) => state.clientsRequests);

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

  // to view document information
  const [open, setOpen] = React.useState(false);

  // which key of the document to view
  const [docKeyView, setDocKeyView] = React.useState<TDocKeyView>("TextView");

  // to view the data of selected Key from Table
  const [viewedTableDoc, setViewedTableDoc] =
    React.useState<RecieveRequestedText>({
      assignedTo: "",
      client: "",
      id: "",
      date: "",
      human: "Male",
      language: "",
      note: "",
      progress: "Pending",
      text: "",
      theme: "",
      category: "",
      approved: "Denied",
    });

  // modal to delete a document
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
      {/* Document delete Dialog Modal */}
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
      {/* Tabel doc keys Viewer Modal */}
      <CustomModal open={open} onClose={() => setOpen((prev) => !prev)}>
        <ParentDocKeyViewer
          docKeyView={docKeyView}
          viewedTableDoc={viewedTableDoc}
        />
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
                        <TableCell
                          key={column.id}
                          align={column.align}
                          sx={{ button: { textTransform: "none" } }}
                        >
                          {column.id === "text" ? (
                            <Button
                              onClick={() => {
                                setViewedTableDoc((prev) => (prev = typedRow));
                                setDocKeyView("TextView");
                                setOpen(true);
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {(value as string).substring(0, 8)}...
                            </Button>
                          ) : column.id === "note" ? (
                            <Button
                              onClick={() => {
                                setViewedTableDoc((prev) => (prev = typedRow));
                                setDocKeyView("NoteView");
                                setOpen(true);
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {(value as string).substring(0, 8)}...
                            </Button>
                          ) : column.id === "theme" ? (
                            <Button
                              onClick={() => {
                                setViewedTableDoc((prev) => (prev = typedRow));
                                setDocKeyView("EventTypeView");
                                setOpen(true);
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {(value as string).substring(0, 8)}...
                            </Button>
                          ) : column.id === "assignedTo" ? (
                            <Button
                              onClick={() => {
                                setViewedTableDoc((prev) => (prev = typedRow));
                                setDocKeyView("AssignedToView");
                                setOpen(true);
                              }}
                              variant="text"
                              fullWidth
                              sx={{ justifyContent: "start", padding: 0 }}
                            >
                              {value}
                            </Button>
                          ) : column.id === "action" ? (
                            <Stack
                              direction={"row"}
                              alignItems={"center"}
                              gap={1}
                            >
                              <ApproveMenu
                                requestId={typedRow.id}
                                approved={typedRow.approved}
                                member={[typedRow.assignedTo]}
                              />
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
                              endIcon={
                                row.progress === "Denied" ? (
                                  <ImCancelCircle />
                                ) : row.progress === "Done" ? (
                                  <IoMdCheckmarkCircleOutline />
                                ) : row.progress === "In Progress" ? (
                                  <RiProgress5Line />
                                ) : row.progress === "Pending" ? (
                                  <MdOutlinePendingActions />
                                ) : (
                                  "primary"
                                )
                              }
                            >
                              {value}
                            </Button>
                          ) : column.id === "category" ? (
                            <Typography>{value}</Typography>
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
