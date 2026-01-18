import React from "react";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import {
  Layers,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

const MaintenanceRowActions = ({
  maintenance,
  canMaintain,
  onStartMaintenance,
  onResolve,
}) => {
  const canStart =
    canMaintain &&
    maintenance.maintenance_status === "OPEN" &&
    maintenance.asset_status === "AVAILABLE";

  const canResolve =
    canMaintain &&
    maintenance.maintenance_status === "OPEN" &&
    maintenance.is_active === 1;

  if (!canStart && !canResolve) {
    return (
      <span className="text-xs text-muted-foreground">
        No actions
      </span>
    );
  }

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 hover:bg-gray-100"
          aria-label="Maintenance actions"
        >
          <Layers className="h-4 w-4 text-[#161E54]" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        className="w-48 bg-gray-50 border border-gray-200"
      >
        <DropdownMenuGroup>
          {canStart && (
            <DropdownMenuItem
              onSelect={() =>
                onStartMaintenance(maintenance.complaint_id)
              }
              className="cursor-pointer text-blue-700 focus:bg-blue-50"
            >
              <AlertTriangle className="mr-2 h-4 w-4" />
              Start Maintenance
            </DropdownMenuItem>
          )}

          {canResolve && (
            <DropdownMenuItem
              onSelect={() =>
                onResolve(maintenance.complaint_id)
              }
              className="cursor-pointer text-green-700 focus:bg-green-50"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Resolve
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default MaintenanceRowActions;
