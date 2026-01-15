import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton, 
  Avatar,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";

import { useAuthSession } from "@repo/auth";
import { useDoctorProfileQuery } from "../../pages/Overview/api/useDoctorProfile";

export interface PatientNavbarProps {
  isCollapsed: boolean;
  onToggleSidebar: () => void;
}

const PatientNavbar: React.FC<PatientNavbarProps> = ({
  isCollapsed,
  onToggleSidebar,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { role, doctorSession } = useAuthSession();
  const { data: profile } = useDoctorProfileQuery();

  const displayName =
    profile?.full_name ||
    (role === "doctor" ? `Doctor ${doctorSession?.user_id ?? ""}`.trim() : "Doctor");

  const licenseLabel =
    profile?.license_number || (role === "doctor" ? `ID: ${doctorSession?.user_id ?? "-"}` : "");

  const avatarLetter = displayName.charAt(0).toUpperCase() || "D";

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "transparent",
        color: "text.primary",
      }}
    >
      <Toolbar
        sx={(t) => ({
          mx: { xs: -1, md: 0 },
          px: { xs: 1.5, md: 2 },
          py: { xs: 0.75, md: 1.25 },
          minHeight: 56,
          boxShadow: t.shadows[1],
          backdropFilter: "blur(14px)",
          borderRadius: 1.5,
          background:
            t.palette.mode === "light"
              ? "rgba(255, 255, 255, 0.9)"
              : "rgba(15, 23, 42, 0.9)",
          border: `1px solid ${
            t.palette.mode === "light"
              ? "rgba(148, 163, 184, 0.35)"
              : "rgba(30, 64, 175, 0.6)"
          }`,
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        })}
      >
        {/* Left: toggle + title */}
        <Box display="flex" alignItems="center" gap={1.5} overflow="hidden">
          <IconButton
            onClick={onToggleSidebar}
            sx={{
              color: "text.primary",
              borderRadius: 2,
              border: "1px solid",
              borderColor: "divider",
              mx: 0.5,
            }}
            edge="start"
          >
            {isCollapsed ? <MenuIcon /> : <CloseIcon />}
          </IconButton>

          <Box
            sx={{ display: "flex", flexDirection: "column", overflow: "hidden" }}
          >
            <Typography
              variant={isMobile ? "subtitle1" : "h6"}
              fontWeight={600}
              noWrap
            >
              TabeebAI Doctor
            </Typography>
            {!isMobile && (
              <Typography variant="caption" color="text.secondary" noWrap>
                Manage your patients, visits & medical records
              </Typography>
            )}
          </Box>
        </Box>

        {/* Right: notifications + avatar */}
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            sx={{ cursor: "pointer" }}
          >
            <Avatar
              alt={displayName}
              sx={{ width: 36, height: 36, fontSize: 16 }}
            >
              {avatarLetter}
            </Avatar>

            {!isMobile && (
              <Box textAlign="left" maxWidth={180}>
                <Typography variant="body2" fontWeight={500} noWrap>
                  {displayName}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {licenseLabel}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default PatientNavbar;
