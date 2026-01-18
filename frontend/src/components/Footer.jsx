import React from "react";
import { cn } from "@/lib/utils";

const Footer = ({ className }) => {
  return (
    <footer
      className={cn(
        "border-t bg-background px-6 py-3 text-xs text-muted-foreground",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span>
          © {new Date().getFullYear()} Indian Oil Corporation Limited
        </span>

        <div className="flex items-center gap-4">
          <span>Asset Management System</span>
          <span className="opacity-60">v1.0.0</span>
          <span className="opacity-60">Internal Use Only</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
