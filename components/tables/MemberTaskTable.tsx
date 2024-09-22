//If Someone Said
"use client";
import * as React from "react";
import { Column, PROGRESS, RecieveRequestedText } from "@/const";
import {
  Box,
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

import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import { MdOutlinePendingActions } from "react-icons/md";
import { RiProgress5Line } from "react-icons/ri";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { ImCancelCircle } from "react-icons/im";
import { setFilterMemberTasks, viewMemberTask } from "@/redux/reducers";
import _ from "lodash";
import ApproveMenu from "../menuButtons/ApproveMenu";

const columns: readonly Column[] = [
  { id: "text", label: "Text" },
  { id: "note", label: "Note" },
  { id: "language", label: "Language" },
  { id: "theme", label: "Event Type" },
  { id: "assignedTo", label: "Assigned To" },
  { id: "progress", label: "Progress" },
  { id: "date", label: "Date" },
  { id: "action", label: "Action" },
];

export default function RequestsTable() {
  const dispatch = useAppDispatch();
  const team = useAppSelector((state) => state.team);
  const user = useAppSelector((state) => state.user);
  const { memberTasks, filterMemberTasks } = useAppSelector(
    (state) => state.memberTasks
  );
  const { clientsRequests } = useAppSelector((state) => state.clientsRequests);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const [isEditor, setIsEditor] = React.useState(true);

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  React.useEffect(() => {
    setIsEditor(() => _.some(team, { isEditor: true, email: user?.email }));
  }, [user]);

  return (
    <Paper
      variant="outlined"
      sx={{ width: "100%", overflow: "hidden", maxHeight: 400 }}
    >
      <TextField
        fullWidth
        label="Search ID"
        sx={{ m: "8px 0px 0px 8px" }}
        onChange={(e) => {
          const {
            currentTarget: { value },
          } = e;
          const newFilter = memberTasks.filter((el) =>
            el.id.toLowerCase().includes(value.toLowerCase())
          );

          dispatch(setFilterMemberTasks(_.uniq(newFilter)));
        }}
      />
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
            {filterMemberTasks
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
                            <Typography>
                              {(value as string).substring(0, 10)}...
                            </Typography>
                          ) : column.id === "note" ? (
                            <Typography>
                              {(value as string).substring(0, 10)}...
                            </Typography>
                          ) : column.id === "action" ? (
                            <Stack
                              direction={"row"}
                              alignItems={"center"}
                              gap={1}
                            >
                              <React.Fragment>
                                {isEditor && (
                                  <ApproveMenu
                                    requestId={typedRow.id}
                                    approved={typedRow.approved}
                                    member={typedRow.assignedTo}
                                  />
                                )}
                              </React.Fragment>

                              <Button
                                disabled={
                                  isEditor
                                    ? false
                                    : typedRow.text.length === 0 ||
                                      typedRow.approved === "On Hold"
                                }
                                onClick={() => {
                                  const taskIndex = memberTasks.findIndex(
                                    (el) => el.id === typedRow.id
                                  );

                                  dispatch(
                                    viewMemberTask(memberTasks[taskIndex])
                                  );
                                }}
                              >
                                Open
                              </Button>
                            </Stack>
                          ) : column.id === "date" ? (
                            <Typography>{value as string}</Typography>
                          ) : column.id === "assignedTo" ? (
                            (value as Array<string>).map((el, idx) => {
                              return <Typography key={idx}>{el}</Typography>;
                            })
                          ) : column.id === "progress" ? (
                            <Button
                              disabled={typedRow.text.length === 0}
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
                              {value as PROGRESS}
                            </Button>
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
        count={memberTasks.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
