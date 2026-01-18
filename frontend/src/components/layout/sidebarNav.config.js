import {
  LayoutDashboard,
  Boxes,
  PlusSquare,
  Wrench,
} from "lucide-react";

export const sidebarNavItems = [
  {
    label: "Dashboard",
    to: "/",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Assets",
    to: "/assets",
    icon: Boxes,
    exact: true, // 🔥 FIX
  },
  {
    label: "Add Asset",
    to: "/assets/add",
    icon: PlusSquare,
  },
  {
    label: "Maintenance",
    to: "/maintenance",
    icon: Wrench,
  },
];
