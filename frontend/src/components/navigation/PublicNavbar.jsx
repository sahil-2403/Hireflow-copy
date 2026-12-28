import { useEffect, useRef, useState } from "react";

import { LogOut, Menu } from "lucide-react";

import { NavLink } from "react-router-dom";

import { NavbarBrand } from "./PublicNavbarParts";
import {
  getDashboardNavLinksByRole,
  getDisplayName,
  getPublicNavLinks,
} from "../../utils/publicNavbar.utils";

import useAuth from "../../hooks/useAuth";
import useLogout from "../../hooks/useLogout";

import ProfileAvatar from "../common/ProfileAvatar";
import getRoleDisplayName from "../../utils/getRoleDisplayName";
import { getDashboardPathForRole } from "../../features/auth/auth.utils";

import LogoutDialog from "../auth/LogoutDialog";
import MobileNavigationDrawer from "./MobileNavigationDrawer";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const PublicNavbar = ({ variant = "public" }) => {
  const { isAuthenticated, user } = useAuth();

  const { logoutUser } = useLogout();

  const menuButtonRef = useRef(null);

  const closeButtonRef = useRef(null);

  const drawerRef = useRef(null);

  const logoutReturnFocusRef = useRef(null);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  const isDashboardNavbar = variant === "dashboard";

  const dashboardPath = getDashboardPathForRole(user?.role);

  const brandPath = isAuthenticated ? dashboardPath : "/";

  const navLinks = isDashboardNavbar
    ? getDashboardNavLinksByRole(user?.role)
    : getPublicNavLinks({
        isAuthenticated,
        role: user?.role,
      });

  /*
   * Company dashboards have more links,
   * so they switch to drawer navigation
   * below the xl breakpoint.
   */
  const desktopNavigationClassName = isDashboardNavbar
    ? "hidden xl:flex"
    : "hidden md:flex";

  const desktopAccountClassName = isDashboardNavbar
    ? "hidden xl:flex"
    : "hidden md:flex";

  const mobileMenuClassName = isDashboardNavbar ? "xl:hidden" : "md:hidden";

  const closeMobileMenu = (restoreFocus = true) => {
    setIsMobileMenuOpen(false);

    if (restoreFocus) {
      window.requestAnimationFrame(() => {
        menuButtonRef.current?.focus();
      });
    }
  };

  const openMobileMenu = () => {
    setIsMobileMenuOpen(true);
  };

  const handleMenuToggle = () => {
    if (isMobileMenuOpen) {
      closeMobileMenu();
      return;
    }

    openMobileMenu();
  };

  const openLogoutDialog = (event, { fromMobileMenu = false } = {}) => {
    /*
     * The mobile logout button disappears when its
     * drawer closes, so focus should return to the
     * persistent menu button instead.
     */
    logoutReturnFocusRef.current = fromMobileMenu
      ? menuButtonRef.current
      : event.currentTarget;

    if (fromMobileMenu) {
      setIsMobileMenuOpen(false);

      /*
       * Wait until the drawer has unmounted and
       * restored body scrolling before opening the
       * logout dialog.
       */
      window.requestAnimationFrame(() => {
        setIsLogoutDialogOpen(true);
      });

      return;
    }

    setIsLogoutDialogOpen(true);
  };

  const closeLogoutDialog = () => {
    setIsLogoutDialogOpen(false);
  };

  /*
   * Lock page scrolling while the mobile
   * navigation drawer is open.
   */
  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusFrame);

      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  /*
   * If the viewport becomes large enough
   * for desktop navigation, close the
   * mobile drawer automatically.
   */
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      isDashboardNavbar ? "(min-width: 1280px)" : "(min-width: 768px)",
    );

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [isDashboardNavbar]);

  const handleDrawerKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMobileMenu();
      return;
    }

    if (event.key !== "Tab" || !drawerRef.current) {
      return;
    }

    const focusableElements = Array.from(
      drawerRef.current.querySelectorAll(FOCUSABLE_SELECTOR),
    ).filter(
      (element) =>
        !element.hasAttribute("disabled") &&
        element.getAttribute("aria-hidden") !== "true",
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];

    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
      return;
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const getDesktopNavLinkClass = ({ isActive }) => {
    return [
      "inline-flex min-h-10",
      "items-center gap-2",
      "px-3 py-2",
      "text-sm font-medium",

      isActive
        ? ["border-b", "text-blue-700"].join(" ")
        : ["text-slate-600", "hover:text-blue-700"].join(" "),
    ].join(" ");
  };

  return (
    <>
      <header
        className={[
          "sticky top-0 z-40",
          "border-b",
          "border-slate-200",
          "bg-white/95",
          "backdrop-blur",
        ].join(" ")}
      >
        <div
          className={[
            "mx-auto flex h-14",
            "w-full max-w-350",
            "items-center",
            "justify-between",
            "gap-3 px-4",
            "sm:px-6",
            "lg:px-8",
          ].join(" ")}
        >
          <NavbarBrand to={brandPath} />

          <nav
            aria-label="Primary navigation"
            className={["items-center gap-1", desktopNavigationClassName].join(
              " ",
            )}
          >
            {navLinks.map((link) => {
              const LinkIcon = link.icon;

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.end}
                  className={getDesktopNavLinkClass}
                >
                  <LinkIcon className="h-4 w-4" aria-hidden="true" />

                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <div
                className={["items-center gap-2", desktopAccountClassName].join(
                  " ",
                )}
              >
                <div className="hidden min-w-0 items-center gap-2.5 lg:flex">
                  <ProfileAvatar user={user} size="xs" />

                  <div className="min-w-0">
                    <p className="max-w-36 truncate text-sm font-medium text-slate-900">
                      {getDisplayName(user)}
                    </p>

                    <p className="max-w-36 truncate text-xs leading-4 text-slate-500">
                      {getRoleDisplayName(user?.role)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(event) => openLogoutDialog(event)}
                  aria-label="Log out"
                  className={[
                    "inline-flex min-h-10",
                    "items-center",
                    "justify-center",
                    "gap-2 rounded-lg",
                    "border",
                    "border-slate-200",
                    "bg-white",
                    "px-3 py-2",
                    "text-sm font-medium",
                    "text-slate-700",
                    "transition-colors",

                    "hover:bg-slate-50",
                    "hover:text-red-600",

                    "focus-visible:outline-none",
                    "focus-visible:ring-2",
                    "focus-visible:ring-blue-500",
                    "focus-visible:ring-offset-2",
                  ].join(" ")}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />

                  <span className="hidden lg:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div
                className={["items-center gap-2", desktopAccountClassName].join(
                  " ",
                )}
              >
                <NavLink
                  to="/login"
                  className={[
                    "inline-flex min-h-10",
                    "items-center",
                    "justify-center",
                    "rounded-lg px-3 py-2",
                    "text-sm font-medium",
                    "text-slate-700",
                    "transition-colors",

                    "hover:bg-slate-100",

                    "focus-visible:outline-none",
                    "focus-visible:ring-2",
                    "focus-visible:ring-blue-500",
                    "focus-visible:ring-offset-2",
                  ].join(" ")}
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  className={[
                    "inline-flex min-h-10",
                    "items-center",
                    "justify-center",
                    "rounded-lg",
                    "bg-blue-600",
                    "px-4 py-2",
                    "text-sm font-medium",
                    "text-white",
                    "transition-colors",

                    "hover:bg-blue-700",

                    "focus-visible:outline-none",
                    "focus-visible:ring-2",
                    "focus-visible:ring-blue-500",
                    "focus-visible:ring-offset-2",
                  ].join(" ")}
                >
                  Register
                </NavLink>
              </div>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={handleMenuToggle}
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className={[
                "grid h-11 w-11",
                "shrink-0 place-items-center",
                // "rounded-xl",
                // "border",
                // "border-slate-200",
                "bg-white",
                "text-slate-700",
                "transition-colors",

                "hover:bg-slate-50",

                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-blue-500",
                "focus-visible:ring-offset-2",

                mobileMenuClassName,
              ].join(" ")}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigationDrawer
        isOpen={isMobileMenuOpen}
        brandPath={brandPath}
        isAuthenticated={isAuthenticated}
        user={user}
        navLinks={navLinks}
        drawerRef={drawerRef}
        closeButtonRef={closeButtonRef}
        onClose={closeMobileMenu}
        onLogout={(event) => openLogoutDialog(event, { fromMobileMenu: true })}
        onKeyDown={handleDrawerKeyDown}
      />

      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={closeLogoutDialog}
        onConfirm={logoutUser}
        returnFocusRef={logoutReturnFocusRef}
      />
    </>
  );
};

export default PublicNavbar;
