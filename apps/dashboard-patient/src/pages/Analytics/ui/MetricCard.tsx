import React from "react";
import {
  Card,
  CardContent,
  IconButton,
  Stack,
  Typography,
  Tooltip,
  Box,
  Chip,
} from "@mui/material";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { alpha, useTheme } from "@mui/material/styles";

type Props = {
  title: string;
  value: React.ReactNode;
  subtitle?: string;
  meta?: string;
  statusChip?: string;
  icon?: React.ReactNode;
  onRefresh?: () => void;
  refreshing?: boolean;
};

const MetricCard: React.FC<Props> = ({
  title,
  value,
  subtitle,
  meta,
  statusChip,
  icon,
  onRefresh,
  refreshing,
}) => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        background: `radial-gradient(900px 280px at 10% 0%, ${alpha(
          theme.palette.primary.main,
          0.18
        )}, transparent 55%),
        radial-gradient(900px 280px at 90% 30%, ${alpha(
          theme.palette.secondary.main,
          0.14
        )}, transparent 55%)`,
      }}
    >
      <CardContent sx={{ p: 2.25, height: "100%", display: "flex" }}>
        <Stack
          direction="row"
          alignItems="flex-start"
          justifyContent="space-between"
          spacing={2}
          sx={{ width: "100%" }}
        >
          <Stack spacing={0.5} sx={{ minWidth: 0 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ display: "grid", placeItems: "center" }}>{icon}</Box>
              <Typography variant="subtitle2" fontWeight={900} noWrap>
                {title}
              </Typography>
              {statusChip ? (
                <Chip size="small" label={statusChip} sx={{ borderRadius: 2 }} />
              ) : null}
            </Stack>

            <Typography variant="h4" fontWeight={950} sx={{ lineHeight: 1.1 }}>
              {value}
            </Typography>

            {subtitle ? (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            ) : null}

            {meta ? (
              <Typography variant="caption" color="text.secondary">
                {meta}
              </Typography>
            ) : null}
          </Stack>

          {onRefresh ? (
            <Tooltip title="Refresh" arrow>
              <span>
                <IconButton
                  onClick={onRefresh}
                  disabled={!!refreshing}
                  sx={{
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: alpha(theme.palette.common.white, theme.palette.mode === "dark" ? 0.06 : 0.7),
                  }}
                >
                  <RefreshRoundedIcon
                    fontSize="small"
                    sx={{
                      animation: refreshing ? "spin 1s linear infinite" : "none",
                      "@keyframes spin": { to: { transform: "rotate(360deg)" } },
                    }}
                  />
                </IconButton>
              </span>
            </Tooltip>
          ) : null}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default MetricCard;
