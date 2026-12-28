import hireflowLogo from "../../assets/brand/hireflow-logo.png";

import {
  BriefcaseBusiness,
  Building2,
  FileText,
  House,
  LayoutDashboard,
  Search,
  UserRound,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { ROLES } from "../../features/auth/auth.constants";
import { getDashboardPathForRole } from "../../features/auth/auth.utils";

const getDisplayName = (user) => {
  return (
    user?.displayName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.firstName ||
    "Guest"
  );
};

const getDashboardNavLinksByRole = (role) => {
  if (role === ROLES.CANDIDATE) {
    return [
      {
        label: "Dashboard",
        path: "/candidate/dashboard",
        icon: LayoutDashboard,
        end: true,
      },
      {
        label: "Profile",
        path: "/candidate/profile",
        icon: UserRound,
      },
      {
        label: "Resume",
        path: "/candidate/resume",
        icon: FileText,
      },
      {
        label: "Applications",
        path: "/candidate/applications",
        icon: BriefcaseBusiness,
      },
      {
        label: "Browse Jobs",
        path: "/jobs",
        icon: Search,
      },
    ];
  }

  if (role === ROLES.OWNER) {
    return [
      {
        label: "Dashboard",
        path: "/company/dashboard",
        icon: LayoutDashboard,
        end: true,
      },
      {
        label: "Profile",
        path: "/company/my-profile",
        icon: UserRound,
      },
      {
        label: "Jobs",
        path: "/company/jobs",
        icon: BriefcaseBusiness,
      },
      {
        label: "Applications",
        path: "/company/applications",
        icon: FileText,
      },
      {
        label: "Company",
        path: "/company/profile",
        icon: Building2,
      },
    ];
  }

  return [];
};

const getPublicNavLinks = ({ isAuthenticated, role }) => {
  const links = [
    {
      label: "Home",
      path: "/",
      icon: House,
      end: true,
    },
    {
      label: "Jobs",
      path: "/jobs",
      icon: Search,
    },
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

const NavbarBrand = ({ to, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      aria-label="Hireflow home"
      className={[
        "inline-flex min-w-0",
        "shrink-0 items-center",
        "rounded-lg",

        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-blue-500",
        "focus-visible:ring-offset-2",
      ].join(" ")}
    >
      <img
        src={hireflowLogo}
        alt=""
        width={1261}
        height={296}
        draggable="false"
        decoding="async"
        className={[
          "h-6 w-auto",
          "max-w-34",
          "object-contain",

          "sm:h-7",
          "sm:max-w-38.5",
        ].join(" ")}
      />
    </NavLink>
  );
};



export {
  NavbarBrand,
  getDashboardNavLinksByRole,
  getDisplayName,
  getPublicNavLinks,
};
