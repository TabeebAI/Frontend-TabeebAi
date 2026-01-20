import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Avatar,
  Box,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Notifications as NotificationsIcon,
} from "@mui/icons-material";

import { usePatientProfileQuery } from "@pages/Overview/api/usePatientOverview";
import { usePatientProfileStore } from "@shared/hooks/state/zustand/usePatientProfileStore";
import { useNotificationsQuery } from "@shared/hooks/api";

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

  usePatientProfileQuery();
  const identity = usePatientProfileStore((s) => s.profile);

  const { data: notifications, isLoading: notificationsLoading } =
    useNotificationsQuery();
  const [notificationsAnchor, setNotificationsAnchor] =
    useState<null | HTMLElement>(null);
  const notificationsOpen = Boolean(notificationsAnchor);
  const unreadCount =
    notifications?.filter((n) => !n.isRead).length ?? 0;

  const nameFromIdentity =
    identity?.first_name || identity?.last_name
      ? [identity?.first_name, identity?.last_name].filter(Boolean).join(" ")
      : null;

  const displayName = nameFromIdentity || identity?.username || "Patient";
  const displayEmail = identity?.email || "";
  const avatarLetter =
    identity?.first_name?.[0]?.toUpperCase() ||
    identity?.username?.[0]?.toUpperCase() ||
    "P";

  const handleOpenNotifications = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    setNotificationsAnchor(event.currentTarget);
  };

  const handleCloseNotifications = () => {
    setNotificationsAnchor(null);
  };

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
              TabeebAI Patient
            </Typography>
            {!isMobile && (
              <Typography variant="caption" color="text.secondary" noWrap>
                Manage your profile, visits & medical records
              </Typography>
            )}
          </Box>
        </Box>

        {/* Right: notifications + avatar */}
        <Box display="flex" alignItems="center" gap={1.5}>
          <IconButton
            sx={{ color: "text.secondary" }}
            onClick={handleOpenNotifications}
            aria-haspopup="true"
            aria-expanded={notificationsOpen ? "true" : undefined}
          >
            {unreadCount > 0 ? (
              <Badge badgeContent={unreadCount} color="primary">
                <NotificationsIcon />
              </Badge>
            ) : (
              <NotificationsIcon />
            )}
          </IconButton>
          <Menu
            anchorEl={notificationsAnchor}
            open={notificationsOpen}
            onClose={handleCloseNotifications}
            PaperProps={{
              sx: {
                width: 320,
                maxWidth: "90vw",
                borderRadius: 2,
                mt: 1,
                textAlign: "right",
              },
            }}
            MenuListProps={{ dense: true }}
            dir="rtl"
          >
            {notificationsLoading ? (
              <MenuItem disabled>
                <Typography variant="body2" color="text.secondary">
                  Loading notifications...
                </Typography>
              </MenuItem>
            ) : notifications?.length ? (
              notifications.map((notification) => (
                <MenuItem
                  key={notification.id}
                  onClick={handleCloseNotifications}
                  sx={{ alignItems: "flex-start", whiteSpace: "normal" }}
                >
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600}>
                      {notification.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {notification.body}
                    </Typography>
                  </Box>
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>
                <Typography variant="body2" color="text.secondary">
                  No notifications yet.
                </Typography>
              </MenuItem>
            )}
          </Menu>

          <Box
            display="flex"
            alignItems="center"
            gap={1}
            sx={{ cursor: "pointer" }}
          >
            <Avatar
              src={identity?.photo || undefined}
              alt={displayName}
              sx={{ width: 36, height: 36, fontSize: 16 }}
            >
              {!identity?.photo && avatarLetter}
            </Avatar>

            {!isMobile && (
              <Box textAlign="left" maxWidth={180}>
                <Typography variant="body2" fontWeight={500} noWrap>
                  {displayName}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {displayEmail}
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
