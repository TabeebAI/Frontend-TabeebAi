import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  PieChart as OverviewIcon,
  CalendarToday,
  QrCodeScanner,
  ExitToApp as LogoutIcon,
} from "@mui/icons-material";
import { DashboardSidebar, type SidebarItem } from "@repo/ui/widget";
import { useLogout } from "@pages/Auth/api/useLogout";

export interface PatientSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const MENU_ITEMS: SidebarItem[] = [
  { icon: OverviewIcon, label: "Overview", route: "/dashboard/overview/profile-user" },
  { icon: CalendarToday, label: "Visits", route: "/dashboard/visits" },
  { icon: QrCodeScanner, label: "Scan QR", route: "/dashboard/scan-visit" },
];

const PatientSidebar: React.FC<PatientSidebarProps> = ({ isCollapsed, onToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useLogout();

  return (
    <DashboardSidebar
      isCollapsed={isCollapsed}
      onToggle={onToggle}
      brandFull="TabeebAI Doctor"
      currentPath={location.pathname}
      onNavigate={navigate}
      items={MENU_ITEMS}
      actions={[
        { icon: LogoutIcon, label: "Log out", onClick: logout },
      ]}
    />
  );
};

export default PatientSidebar;
