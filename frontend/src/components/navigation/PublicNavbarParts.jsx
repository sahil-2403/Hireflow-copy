import hireflowLogo from "../../assets/brand/hireflow-logo.png";

import { NavLink } from "react-router-dom";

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



export { NavbarBrand };
