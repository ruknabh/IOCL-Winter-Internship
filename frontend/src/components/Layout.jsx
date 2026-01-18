import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="h-screen overflow-hidden grid grid-cols-[16rem_1fr] bg-slate-50">
      {/* 🔷 SIDEBAR */}
      <Sidebar />

      {/* 🔷 MAIN COLUMN */}
      <div className="flex h-screen flex-col">
        <Navbar />

        {/* 🔷 SCROLL AREA */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          {/* PAGE CONTENT */}
          <main className="px-6 py-5">
            <Outlet />
          </main>

          {/* ✅ FOOTER PUSHED TO BOTTOM */}
          <Footer className="mt-auto" />
        </div>
      </div>
    </div>
  );
};

export default Layout;
