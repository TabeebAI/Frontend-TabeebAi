import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  PieChart as OverviewIcon,
  // Forum as ChatBotIcon,
  SmartToyOutlined as SmartToyOutlinedIcon,
  AnalyticsRounded as AnalyticsIcon,
  History as VisitsIcon,
  Science as TestsIcon,
  Reviews as ReviewsIcon,
  HealingRounded as FractureIcon,
  ExitToApp as LogoutIcon,
} from "@mui/icons-material";
import { DashboardSidebar, type SidebarItem } from "@repo/ui/widget";
import { useLogout } from "@pages/Auth/api/useLogout";

export interface PatientSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const MENU_ITEMS: SidebarItem[] = [
  {
    icon: OverviewIcon,
    label: "Overview",
    route: "/dashboard/profile-user",
  },
  {
    icon: AnalyticsIcon,
    label: "Analytics",
    route: "/dashboard/Analytics",
  },
  { icon: SmartToyOutlinedIcon, label: "Smart Assistant", route: "/dashboard/chat-bot" },
  // {
  //   icon: MedicalRecordIcon,
  //   label: "Medical record",
  //   route: "/dashboard/medical-record",
  // },
  {
    icon: VisitsIcon,
    label: "Visits",
    route: "/dashboard/visits",
  },
  {
    icon: TestsIcon,
    label: "Tests",
    route: "/dashboard/tests",
  },
  {
    icon: FractureIcon,
    label: "Fracture AI",
    route: "/dashboard/fracture-predict",
  },
  {
    icon: ReviewsIcon,
    label: "Reviews",
    route: "/dashboard/reviews",
  },
];

const PatientSidebar: React.FC<PatientSidebarProps> = ({
  isCollapsed,
  onToggle,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useLogout();

  return (
    <DashboardSidebar
      isCollapsed={isCollapsed}
      onToggle={onToggle}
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
