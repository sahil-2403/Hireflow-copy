import {
  LogIn,
  LogOut,
  UserPlus,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import getRoleDisplayName from "../../utils/getRoleDisplayName";
import ProfileAvatar from "../common/ProfileAvatar";
import { NavbarBrand } from "./PublicNavbarParts";
import { getDisplayName } from "../../utils/publicNavbar.utils";

const getMobileNavLinkClass = ({ isActive }) => {
  return [
    "flex min-h-11",
    "items-center gap-3",
    "px-3 py-2.5",
    "text-sm font-medium",
    isActive
      ? ["border-b", "text-blue-700"].join(" ")
      : ["text-slate-700", "hover:text-blue-700"].join(" "),
  ].join(" ");
};

const MobileNavigationDrawer = ({
  isOpen,
  brandPath,
  isAuthenticated,
  user,
  navLinks,
  drawerRef,
  closeButtonRef,
  onClose,
  onLogout,
  onKeyDown,
}) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/35 backdrop-blur-[1px]"
        onClick={() => onClose()}
      />

      <aside
        ref={drawerRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        onKeyDown={onKeyDown}
        style={{
          paddingTop: "max(1rem, env(safe-area-inset-top))",
          paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
        }}
        className={[
          "absolute inset-y-0",
          "right-0 flex",
          "w-[min(88vw,360px)]",
          "min-w-0 flex-col",
          "border-l",
          "border-slate-200",
          "bg-white",
          "shadow-2xl",
          "shadow-slate-950/15",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-3 px-4 pb-4">
          <NavbarBrand to={brandPath} onClick={() => onClose(false)} />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => onClose()}
            aria-label="Close navigation menu"
            className={[
              "grid h-11 w-11",
              "shrink-0",
              "place-items-center",
              "rounded-xl",
              "border",
              "border-slate-200",
              "bg-white",
              "text-slate-700",
              "transition-colors",
              "hover:bg-slate-50",
              "focus-visible:outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-blue-500",
            ].join(" ")}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4">
          {isAuthenticated && (
            <div className="mb-4 flex min-w-0 items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3">
              <ProfileAvatar user={user} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-950">
                  {getDisplayName(user)}
                </p>
                <p className="truncate text-xs leading-5 text-slate-500">
                  {getRoleDisplayName(user?.role)}
                </p>
              </div>
            </div>
          )}

          <nav aria-label="Mobile navigation" className="grid gap-1">
            {navLinks.map((link) => {
              const LinkIcon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.end}
                  onClick={() => onClose(false)}
                  className={getMobileNavLinkClass}
                >
                  <LinkIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 truncate">{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="my-4 border-t border-slate-200" />

          {isAuthenticated ? (
            <button
              type="button"
              onClick={onLogout}
              className={[
                "flex min-h-11",
                "w-full items-center",
                "gap-3 rounded-xl",
                "px-3 py-2.5",
                "text-sm font-medium",
                "text-red-600",
                "transition-colors",
                "hover:bg-red-50",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-red-500",
              ].join(" ")}
            >
              <LogOut className="h-5 w-5 shrink-0" aria-hidden="true" />
              Logout
            </button>
          ) : (
            <div className="grid gap-2">
              <NavLink
                to="/login"
                onClick={() => onClose(false)}
                className={[
                  "flex min-h-11",
                  "items-center",
                  "justify-center",
                  "gap-2 rounded-xl",
                  "border",
                  "border-slate-200",
                  "bg-white",
                  "px-4 py-2.5",
                  "text-sm font-medium",
                  "text-slate-700",
                  "hover:bg-slate-50",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-blue-500",
                ].join(" ")}
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Login
              </NavLink>

              <NavLink
                to="/register"
                onClick={() => onClose(false)}
                className={[
                  "flex min-h-11",
                  "items-center",
                  "justify-center",
                  "gap-2 rounded-xl",
                  "bg-blue-600",
                  "px-4 py-2.5",
                  "text-sm font-medium",
                  "text-white",
                  "hover:bg-blue-700",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-blue-500",
                ].join(" ")}
              >
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Create account
              </NavLink>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default MobileNavigationDrawer;
