import React from "react";
import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Tooltip,
  Typography,
  Box,
  TableContainer,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { EditOutlined, DownloadOutlined } from "@mui/icons-material";
import type { LaptechSession } from "../../model/laptechSessions.types";
import { getFullName } from "../../model/laptechSessions.utils";

type Props = {
  rows: LaptechSession[];
  onEdit: (session: LaptechSession) => void;
  onDownload: (session: LaptechSession) => void;
};

const clampCell = {
  maxWidth: 420,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;

const LaptechSessionsTable: React.FC<Props> = ({ rows, onEdit, onDownload }) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1.5,
        overflow: "hidden",
      }}
    >
      <TableContainer sx={{ maxHeight: 520 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {["ID", "Patient", "Doctor", "Type of Test", "Analysis Explanation"].map((h) => (
                <TableCell
                  key={h}
                  sx={{
                    fontWeight: 900,
                    bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.16 : 0.06),
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  {h}
                </TableCell>
              ))}

              <TableCell
                align="right"
                sx={{
                  fontWeight: 900,
                  width: 160,
                  bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.16 : 0.06),
                  borderBottom: "1px solid",
                  borderColor: "divider",
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((s) => {
              const patientName = getFullName(s.patient?.first_name, s.patient?.last_name);

              return (
                <TableRow
                  key={s.id}
                  hover
                  sx={{
                    "&:hover": {
                      bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.08 : 0.04),
                    },
                  }}
                >
                  <TableCell sx={{ fontWeight: 800 }}>{s.id}</TableCell>
                  <TableCell>{patientName || "-"}</TableCell>
                  <TableCell>{s.doctor?.doctor_name ?? "-"}</TableCell>

                  <TableCell>
                    <Tooltip title={s.Type_of_Test || ""} arrow>
                      <Typography variant="body2" sx={clampCell}>
                        {s.Type_of_Test || "-"}
                      </Typography>
                    </Tooltip>
                  </TableCell>

                  <TableCell>
                    <Tooltip title={s.Analysis_Explanation || ""} arrow>
                      <Typography variant="body2" sx={clampCell}>
                        {s.Analysis_Explanation || "-"}
                      </Typography>
                    </Tooltip>
                  </TableCell>

                  <TableCell align="right">
                    <Box sx={{ display: "inline-flex", gap: 0.75 }}>
                      <Tooltip title="Edit" arrow>
                        <IconButton
                          onClick={() => onEdit(s)}
                          size="small"
                          sx={{
                            borderRadius: 2,
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.12 : 0.05),
                          }}
                        >
                          <EditOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title={s.uploaded ? "Download file" : "No file"} arrow>
                        <span>
                          <IconButton
                            onClick={() => onDownload(s)}
                            size="small"
                            disabled={!s.uploaded}
                            sx={{
                              borderRadius: 2,
                              border: "1px solid",
                              borderColor: "divider",
                              bgcolor: alpha(theme.palette.secondary.main, theme.palette.mode === "dark" ? 0.12 : 0.05),
                            }}
                          >
                            <DownloadOutlined fontSize="small" />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}

            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} sx={{ py: 7 }}>
                  <Typography align="center" color="text.secondary" fontWeight={700}>
                    No sessions found.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default LaptechSessionsTable;
