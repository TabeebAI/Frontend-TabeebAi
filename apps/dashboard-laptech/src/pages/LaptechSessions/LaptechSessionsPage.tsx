import React, { useMemo, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Stack,
  Typography,
  Chip,
  TextField,
  InputAdornment,
  Alert,
  CircularProgress,
  TablePagination,
} from "@mui/material";
import { BiotechOutlined, SearchOutlined } from "@mui/icons-material";

import { useLaptechSessionsQuery, useUpdateLaptechSessionMutation } from "./api/useLaptechSessions";
import type { LaptechSession } from "./model/laptechSessions.types";
import { resolveUploadedUrl, getFullName } from "./model/laptechSessions.utils";

import LaptechSessionsTable from "./ui/table/LaptechSessionsTable";
import EditLaptechSessionDialog from "./ui/dialog/EditLaptechSessionDialog";

const LaptechSessionsPage: React.FC = () => {
  const { data, isLoading, isError } = useLaptechSessionsQuery();
  const updateMutation = useUpdateLaptechSessionMutation();

  const sessions = useMemo(() => data ?? [], [data]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  const [editing, setEditing] = useState<LaptechSession | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return sessions;

    return sessions.filter((s) => {
      const patient = getFullName(s.patient?.first_name, s.patient?.last_name).toLowerCase();
      const doctor = (s.doctor?.doctor_name ?? "").toLowerCase();
      const type = (s.Type_of_Test ?? "").toLowerCase();
      const analysis = (s.Analysis_Explanation ?? "").toLowerCase();
      return (
        patient.includes(q) ||
        doctor.includes(q) ||
        type.includes(q) ||
        analysis.includes(q) ||
        String(s.id).includes(q)
      );
    });
  }, [sessions, search]);

  const paged = useMemo(() => {
    const start = page * rowsPerPage;
    return filtered.slice(start, start + rowsPerPage);
  }, [filtered, page, rowsPerPage]);

  const totalSessions = sessions.length;

  const uniqueDoctors = useMemo(() => {
    return new Set(sessions.map((s) => s.doctor?.doctor_name).filter(Boolean)).size;
  }, [sessions]);

  const handleEdit = (s: LaptechSession) => setEditing(s);

  const handleDownload = (s: LaptechSession) => {
    const url = resolveUploadedUrl("http://192.168.154.185:8000", s.uploaded);
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmitEdit = async (params: { analysis: string; file: File | null }) => {
    if (!editing) return;

    await updateMutation.mutateAsync({
      sessionId: editing.id,
      Analysis_Explanation: params.analysis,
      file: params.file,
    });

    setEditing(null);
  };

  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{px: 2}}>
        <Stack spacing={2.5}>
          {/* Spectacular header */}
          <Card
            elevation={0}
            sx={{
              borderRadius: 1.5,
              border: "1px solid",
              borderColor: "divider",
              background:
                "radial-gradient(1200px 400px at 10% 0%, rgba(25,118,210,0.16), transparent 60%), radial-gradient(900px 360px at 90% 30%, rgba(156,39,176,0.14), transparent 55%)",
            }}
          >
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                <Stack direction="row" spacing={1.25} alignItems="center" flex={1}>
                  <BiotechOutlined />
                  <Box>
                    <Typography variant="h5" fontWeight={800}>
                      Laptech Sessions
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      View sessions, download uploaded results, and update analysis explanation.
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip label={`Total: ${totalSessions}`} />
                  <Chip label={`Doctors: ${uniqueDoctors}`} variant="outlined" />
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          {/* Search */}
          <TextField
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Search by patient, doctor, test type, explanation, or id..."
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlined fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          {/* States */}
          {isLoading && (
            <Stack alignItems="center" sx={{ py: 8 }}>
              <CircularProgress />
              <Typography sx={{ mt: 2 }} color="text.secondary">
                Loading sessions...
              </Typography>
            </Stack>
          )}

          {isError && (
            <Alert severity="error">
              Failed to load sessions. Please check the API and try again.
            </Alert>
          )}

          {!isLoading && !isError && (
            <>
              <LaptechSessionsTable
                rows={paged}
                onEdit={handleEdit}
                onDownload={handleDownload}
              />

              <TablePagination
                component="div"
                count={filtered.length}
                page={page}
                onPageChange={(_, p) => setPage(p)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
                rowsPerPageOptions={[5, 8, 10, 25]}
              />
            </>
          )}
        </Stack>
      </Box>

      <EditLaptechSessionDialog
        open={!!editing}
        session={editing}
        onClose={() => (updateMutation.isPending ? null : setEditing(null))}
        onSubmit={handleSubmitEdit}
        isSubmitting={updateMutation.isPending}
      />
    </Box>
  );
};

export default LaptechSessionsPage;
