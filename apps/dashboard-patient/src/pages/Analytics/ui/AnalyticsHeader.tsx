import React from "react";
import { Card, CardContent, Stack, Typography, Chip, Button, TextField } from "@mui/material";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import MonitorHeartRoundedIcon from "@mui/icons-material/MonitorHeartRounded";
import { alpha, useTheme } from "@mui/material/styles";

type Props = {
  patientId: number;
  device: string;
  date: string;
  setDate: (v: string) => void;
  onRefreshAll: () => void;
  refreshingAll?: boolean;
  onRefreshHeart: () => void;
  onRefreshBp: () => void;
  onRefreshPredict: () => void;
  onRefreshGraph: () => void;
};

const AnalyticsHeader: React.FC<Props> = ({
  patientId,
  device,
  date,
  setDate,
  onRefreshAll,
  refreshingAll,
  onRefreshHeart,
  onRefreshBp,
  onRefreshPredict,
  onRefreshGraph,
}) => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        background: `radial-gradient(1200px 420px at 10% 0%, ${alpha(
          theme.palette.primary.main,
          0.20
        )}, transparent 60%),
        radial-gradient(1000px 420px at 90% 25%, ${alpha(
          theme.palette.secondary.main,
          0.16
        )}, transparent 55%)`,
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
          <Stack direction="row" spacing={1.25} alignItems="center" flex={1}>
            <MonitorHeartRoundedIcon />
            <div>
              <Typography variant="h5" fontWeight={950}>
                Health Analytics
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Heart rate, blood pressure, and risk prediction — visualized.
              </Typography>
            </div>
          </Stack>

          <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center" justifyContent="flex-end">
            <Chip label={`Patient: ${patientId || "—"}`} />
            <Chip label={`Device: ${device}`} variant="outlined" />

            <TextField
              size="small"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              sx={{
                minWidth: 150,
                "& .MuiOutlinedInput-root": { borderRadius: 2 },
              }}
            />

            <Button
              variant="contained"
              startIcon={<RefreshRoundedIcon />}
              onClick={onRefreshAll}
              disabled={refreshingAll}
              sx={{ borderRadius: 2, fontWeight: 900 }}
            >
              Refresh all
            </Button>

            <Button variant="outlined" onClick={onRefreshHeart} sx={{ borderRadius: 2 }}>
              Refresh HR
            </Button>
            <Button variant="outlined" onClick={onRefreshBp} sx={{ borderRadius: 2 }}>
              Refresh BP
            </Button>
            <Button variant="outlined" onClick={onRefreshPredict} sx={{ borderRadius: 2 }}>
              Refresh Risk
            </Button>
            <Button variant="outlined" onClick={onRefreshGraph} sx={{ borderRadius: 2 }}>
              Refresh Graph
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AnalyticsHeader;
