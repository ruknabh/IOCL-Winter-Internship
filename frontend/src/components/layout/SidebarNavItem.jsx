import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const baseItem =
  "flex items-center gap-3 px-5 h-[48px] text-[15px] rounded-md transition-all duration-150";

const iconClass = "w-5 h-5";

const SidebarNavItem = ({ label, to, icon: Icon, exact }) => {
  return (
    <NavLink
      to={to}
      end={exact}
      className={({ isActive }) =>
        cn(
          baseItem,
          isActive
            ? "bg-white/10 border-l-4 border-[#F16D34] font-medium"
            : "hover:bg-white/10"
        )
      }
    >
      <Icon className={iconClass} />
      <span>{label}</span>
    </NavLink>
  );
};

export default SidebarNavItem;
