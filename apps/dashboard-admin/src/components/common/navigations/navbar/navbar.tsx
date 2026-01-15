import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Menu,
  MenuItem,
  Divider,
  Avatar,
  Box,
  CircularProgress,
  Tabs,
  Tab,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  KeyboardArrowDown as KeyboardArrowDownIcon,
  AccountCircle as ProfileIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useToasterContext } from "@contexts/toaster/useToasterContext";
import { useAdminAuth } from "@hooks/api/auth/useAdminAuth";


const Navbar: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { showToaster } = useToasterContext();
  const { logout, loading } = useAdminAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const navTabs = [
    { label: "Doctors", path: "/dashboard/doctors" },
    { label: "Labtechs", path: "/dashboard/labtechs" },
  ];
  const activeTab =
    navTabs.find((tab) => location.pathname.startsWith(tab.path))?.path ?? false;

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleProfileClick = () => {
    navigate("/profile");
    handleMenuClose();
  };

  const handleLogout = async () => {
  try {
    await logout();
    showToaster({ message: "Logout successful!", type: "success" });
    navigate("/admin/login");
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unexpected Error";
    showToaster({ message: errorMessage, type: "error" });
  } finally {
    handleMenuClose();
  }
};


  return (
    <AppBar
      position="static"
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        boxShadow: theme.shadows[1],
        borderRadius: { xs: 0, sm: 2 },
        mt: { xs: 0, sm: 2 },
        px: 2,
        py: 1,
        backdropFilter: "blur(20px)",
        background:
          theme.palette.mode === "light"
            ? "rgba(255, 255, 255, 0.8)"
            : "rgba(36, 48, 63, 0.8)",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          px: { xs: 0, sm: 2 },
          gap: 2,
        }}
      >
        <Box display="flex" alignItems="center" gap={2} sx={{ minWidth: 0 }}>
          <Typography variant="h6" fontWeight={700} sx={{ whiteSpace: "nowrap" }}>
            Admin Console
          </Typography>
          <Tabs
            value={activeTab}
            variant={isMobile ? "scrollable" : "standard"}
            allowScrollButtonsMobile
            textColor="primary"
            indicatorColor="primary"
            sx={{ minHeight: 40 }}
          >
            {navTabs.map((tab) => (
              <Tab
                key={tab.path}
                label={tab.label}
                value={tab.path}
                to={tab.path}
                component={NavLink}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  minHeight: 40,
                  borderRadius: 2,
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Right Section - Actions */}
        <Box display="flex" alignItems="center">
          {/* Profile Dropdown */}
          <Box
            display="flex"
            alignItems="center"
            gap={1}
            onClick={handleMenuOpen}
            sx={{ cursor: "pointer", ml: 2 }}
          >
            <Avatar
              src="https://placehold.co/150"
              sx={{ width: { xs: 32, sm: 40 }, height: { xs: 32, sm: 40 } }}
            />
            {!isMobile && (
              <Box textAlign="left">
                <Typography variant="body2" fontWeight={500} noWrap>
                  John Doe
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  noWrap
                  sx={{ display: { xs: "none", sm: "block" } }}
                >
                  john@example.com
                </Typography>
              </Box>
            )}
            <KeyboardArrowDownIcon fontSize={isMobile ? "small" : "medium"} />
          </Box>

          {/* Profile Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                width: 220,
                mt: 1,
                boxShadow: theme.shadows[4],
                borderRadius: 2,
                bgcolor: theme.palette.background.paper,
              },
            }}
          >
            <MenuItem
              onClick={handleProfileClick}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: theme.palette.text.primary,
                "&:hover": {
                  bgcolor: theme.palette.primary.dark,
                  color: theme.palette.background.default,
                },
              }}
            >
              <ProfileIcon fontSize="small" />
              Profile
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={handleLogout}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                position: "relative",
                color: theme.palette.text.primary,
                "&:hover": {
                  bgcolor: theme.palette.primary.dark,
                  color: theme.palette.background.default,
                },
              }}
            >
              {loading && (
                <CircularProgress
                  size={16}
                  sx={{ position: "absolute", left: 12 }}
                />
              )}
              <LogoutIcon fontSize="small" />
              Log Out
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
