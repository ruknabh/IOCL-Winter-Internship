import React from "react";
import { useNavigate } from "react-router-dom";
import { UserCircle, LogOut } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* 🔷 LEFT: BRAND */}
      <div className="flex items-center gap-4">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Indian_Oil_Logo.svg"
          alt="Indian Oil"
          className="h-8 w-auto"
        />

        <div className="leading-tight">
          <p className="text-sm font-semibold text-[#161E54]">IndianOil | The Energy of India</p>
          <p className="text-xs text-gray-500">Asset Management System | Bongaigaon Refinery</p>
        </div>
      </div>

      {/* 🔷 RIGHT: PROFILE MENU */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-muted focus:outline-none">
            <UserCircle className="h-7 w-7 text-[#161E54]" />

            <div className="hidden sm:flex flex-col items-start leading-tight">
              <span className="text-sm font-medium text-foreground">
                {auth?.userId}
              </span>
              <span className="text-xs text-muted-foreground">
                {auth?.role}
              </span>
            </div>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            Signed in as
            <div className="mt-1 text-xs text-muted-foreground">
              {auth?.userId}
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={handleLogout}
            className="text-red-600 focus:text-red-600"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
};

export default Navbar;
