import {
  BriefcaseBusiness,
  Building2,
  FileText,
  House,
  LayoutDashboard,
  Search,
  UserRound,
} from "lucide-react";

import { ROLES } from "../../features/auth/auth.constants";
import { getDashboardPathForRole } from "../../features/auth/auth.utils";

export const getDisplayName = (user) => {
  return (
    user?.displayName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.firstName ||
    "Guest"
  );
};

export const getDashboardNavLinksByRole = (role) => {
  if (role === ROLES.CANDIDATE) {
    return [
      { label: "Dashboard", path: "/candidate/dashboard", icon: LayoutDashboard, end: true },
      { label: "Profile", path: "/candidate/profile", icon: UserRound },
      { label: "Resume", path: "/candidate/resume", icon: FileText },
      { label: "Applications", path: "/candidate/applications", icon: BriefcaseBusiness },
      { label: "Browse Jobs", path: "/jobs", icon: Search },
    ];
  }

  if (role === ROLES.OWNER) {
    return [
      { label: "Dashboard", path: "/company/dashboard", icon: LayoutDashboard, end: true },
      { label: "Profile", path: "/company/my-profile", icon: UserRound },
      { label: "Jobs", path: "/company/jobs", icon: BriefcaseBusiness },
      { label: "Applications", path: "/company/applications", icon: FileText },
      { label: "Company", path: "/company/profile", icon: Building2 },
    ];
  }

  return [];
};

export const getPublicNavLinks = ({ isAuthenticated, role }) => {
  const links = [
    { label: "Home", path: "/", icon: House, end: true },
    { label: "Jobs", path: "/jobs", icon: Search },
  ];

  if (isAuthenticated) {
    links.push({
      label: "Dashboard",
      path: getDashboardPathForRole(role),
      icon: LayoutDashboard,
    });
  }

  return links;
};
