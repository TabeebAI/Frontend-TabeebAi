import React from "react";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import SmartToyIcon from "@mui/icons-material/SmartToy";

type Props = {
  title?: string;
  subtitle?: string;
  statusLabel?: string;
};

const ChatHeader: React.FC<Props> = ({
  title = "المسعف الذكي",
  subtitle = "تحدث مع المساعد للحصول على إرشادات ومعلومات أولية (لا تغني عن الطبيب).",
  statusLabel = "جاهز للمساعدة",
}) => {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 2.5,
        border: "1px solid",
        borderColor: "divider",
        overflow: "hidden",
        background: `
          radial-gradient(900px 360px at 10% 0%, ${alpha(theme.palette.primary.main, 0.16)}, transparent 60%),
          radial-gradient(700px 320px at 90% 20%, ${alpha(theme.palette.secondary.main, 0.12)}, transparent 55%),
          ${theme.palette.background.paper}
        `,
      }}
    >
      <CardContent sx={{ py: 2.5 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
          <Stack direction="row" spacing={1.25} alignItems="center" flex={1}>
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                bgcolor: alpha(theme.palette.primary.main, 0.12),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.18)}`,
              }}
            >
              <SmartToyIcon sx={{ color: theme.palette.primary.main }} />
            </Box>

            <Box>
              <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: 0.2 }}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={statusLabel}
              sx={{
                fontWeight: 700,
                bgcolor: alpha(theme.palette.success.main, 0.12),
                color: theme.palette.success.dark,
                border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
              }}
            />
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                bgcolor: theme.palette.success.main,
                boxShadow: `0 0 10px ${alpha(theme.palette.success.main, 0.55)}`,
              }}
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ChatHeader;
