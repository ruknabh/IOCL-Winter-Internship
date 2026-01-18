import React from "react";
import SidebarNavItem from "./layout/SidebarNavItem";
import { sidebarNavItems } from "./layout/sidebarNav.config";

const Sidebar = () => {
  return (
    <aside className="w-64 h-screen bg-linear-to-b from-[#161E54] to-[#1E2670] text-[#BBE0EF] flex flex-col border-r border-white/10 overflow-y-auto">
      {/* 🔷 BRAND (COMPACT, PROFESSIONAL) */}
      <div className="px-5 h-16 flex items-center gap-3 border-b border-white/10">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Indian_Oil_Logo.svg"
          alt="IOCL"
          className="h-8 w-auto bg-white rounded px-2 py-1"
        />

        <div className="leading-tight">
          <p className="text-sm font-semibold text-white">Asset Manager</p>
          <p className="text-[11px] opacity-70">Internal System</p>
        </div>
      </div>

      {/* 🔷 NAVIGATION */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {sidebarNavItems.map((item) => (
          <SidebarNavItem
            key={item.to}
            label={item.label}
            to={item.to}
            icon={item.icon}
            exact={item.exact}
          />
        ))}
      </nav>

      {/* 🔷 FOOTER (MINIMAL SYSTEM INFO) */}
      <div className="px-4 py-3 border-t border-white/10 text-[11px] text-[#BBE0EF]/70">
        <div className="flex items-center justify-between">
          <span>
          <a
            href="https://iocl.com/"
            target="_blank"
            rel="noreferrer"
            className="mt-3 text-[11px] text-[#BBE0EF] opacity-70 hover:opacity-100 hover:underline transition"
          >
            {" "}
            🔗 Official IOCL{" "}
          </a></span>
          <span className="text-[#F16D34] font-medium">AMS v1.0</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
