import React, { useEffect, useState } from "react";
import { Box, useMediaQuery, useTheme } from "@mui/material";

type IconComponent = React.ElementType<{ fontSize?: "inherit" | "small" | "medium" | "large" }>;

export type SidebarItem = {
  icon: IconComponent;
  label: string;
  route: string;
};

export type SidebarAction = {
  icon: IconComponent;
  label: string;
  onClick: () => void;
};

export interface DashboardSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  brandFull?: string;
  brandCollapsed?: string;
  items: SidebarItem[];
  actions?: SidebarAction[];
  currentPath: string;
  onNavigate: (route: string) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  isCollapsed,
  onToggle,
  brandFull = "TabeebAI",
  brandCollapsed = "T",
  items,
  actions = [],
  currentPath,
  onNavigate,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [showLabels, setShowLabels] = useState(!isCollapsed);

  useEffect(() => {
    if (!isCollapsed) {
      const timer = setTimeout(() => setShowLabels(true), 180);
      return () => clearTimeout(timer);
    }
    setShowLabels(false);
  }, [isCollapsed]);

  const width = isMobile ? (isCollapsed ? 0 : 260) : isCollapsed ? 69 : 260;

  return (
    <>
      {isMobile && !isCollapsed && (
        <Box
          onClick={onToggle}
          sx={{
            position: "fixed",
            inset: 0,
            bgcolor: "rgba(15,23,42,0.55)",
            zIndex: 29,
          }}
        />
      )}

      <Box
        component="nav"
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width,
          height: "100vh",
          bgcolor: "background.paper",
          color: "text.primary",
          borderRight: 1,
          borderColor: "divider",
          boxShadow: 6,
          overflowX: "hidden",
          transition: "width 0.3s ease",
          display: "flex",
          flexDirection: "column",
          zIndex: 30,
        }}
      >
        <Box
          sx={{
            fontFamily: "adamina, system-ui, sans-serif",
            fontSize: { xs: "22px", lg: "26px" },
            textAlign: "center",
            whiteSpace: "nowrap",
            overflow: "hidden",
            py: 2.5,
            px: 1.5,
          }}
        >
          {isCollapsed ? brandCollapsed : brandFull}
        </Box>

        <Box
          component="hr"
          sx={{
            my: 1,
            border: 0,
            height: 0.001,
            mx: 2,
            background:
              "linear-gradient(to right, transparent, rgba(148,163,184,0.7), transparent)",
            opacity: 0.6,
          }}
        />

        <Box sx={{ flexGrow: 1, px: 1.5, pt: 1, overflowY: "auto" }}>
          {items.map(({ icon: Icon, label, route }) => {
            const isSelected = currentPath.startsWith(route);
            return (
              <Box
                key={label}
                onClick={() => {
                  onNavigate(route);
                  if (isMobile) onToggle();
                }}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: isCollapsed ? "center" : "flex-start",
                  px: 1,
                  py: 1,
                  mb: 0.5,
                  borderRadius: 2,
                  cursor: "pointer",
                  bgcolor: isSelected ? "primary.dark" : "transparent",
                  color: isSelected ? "background.default" : "text.primary",
                  "&:hover": {
                    bgcolor: "primary.dark",
                    color: "background.default",
                  },
                  transition: "background-color 0.18s, color 0.18s",
                }}
              >
                <Icon fontSize="medium" />
                {!isCollapsed && (
                  <Box
                    component="span"
                    sx={{
                      ml: 1,
                      opacity: showLabels ? 1 : 0,
                      transform: showLabels ? "translateX(0)" : "translateX(-8px)",
                      transition: "opacity 0.18s, transform 0.18s",
                      fontSize: 14,
                      fontWeight: isSelected ? 600 : 500,
                    }}
                  >
                    {label}
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>

        {actions.length > 0 && (
          <Box sx={{ px: 1.5, pb: 2 }}>
            {actions.map(({ icon: Icon, label, onClick }) => (
              <Box
                key={label}
                onClick={onClick}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: isCollapsed ? "center" : "flex-start",
                  px: 1,
                  py: 1,
                  mb: {xs: 8, md: 0.5},
                  borderRadius: 2,
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "primary.dark",
                    color: "background.default",
                  },
                  transition: "background-color 0.18s, color 0.18s",
                }}
              >
                <Icon fontSize="medium" />
                {!isCollapsed && (
                  <Box
                    component="span"
                    sx={{
                      ml: 1,
                      opacity: showLabels ? 1 : 0,
                      transform: showLabels ? "translateX(0)" : "translateX(-8px)",
                      transition: "opacity 0.18s, transform 0.18s",
                      fontSize: 14,
                    }}
                  >
                    {label}
                  </Box>
                )}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </>
  );
};

export default DashboardSidebar;
