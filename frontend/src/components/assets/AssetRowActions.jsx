import React from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { isAdmin } from "@/utils/roleUtils";

import {
  Layers,
  Pencil,
  History,
  Trash2,
  UserPlus,
  UserMinus,
} from "lucide-react";

const AssetRowActions = ({
  asset,
  role,
  onEdit,
  onViewHistory,
  onScrap,
  onDelete,
  onAssign,
  onUnassign, // 🆕
}) => {
  const isAssigned = asset.asset_status === "ASSIGNED";

  return (
    <div className="flex items-center justify-end gap-2">
      {/* EDIT */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onEdit(asset)}
        className="h-8"
      >
        <Pencil className="mr-1 h-3.5 w-3.5" />
        Edit
      </Button>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-gray-100"
          >
            <Layers className="h-4 w-4 text-[#161E54]" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-48 rounded-md bg-gray-50 border border-gray-200 shadow-md"
        >
          {/* VIEW HISTORY */}
          <DropdownMenuGroup>
            <DropdownMenuItem
              onSelect={() => onViewHistory(asset.asset_tag_no)}
            >
              <History className="mr-2 h-4 w-4" />
              View History
            </DropdownMenuItem>
          </DropdownMenuGroup>

          {isAdmin(role) && (
            <>
              <DropdownMenuSeparator />

              <DropdownMenuGroup>
                {/* ASSIGN */}
                {!isAssigned && (
                  <DropdownMenuItem
                    onSelect={() => onAssign(asset)}
                  >
                    <UserPlus className="mr-2 h-4 w-4" />
                    Assign Asset
                  </DropdownMenuItem>
                )}

                {/* UNASSIGN */}
                {isAssigned && (
                  <DropdownMenuItem
                    onSelect={() => onUnassign(asset)}
                    className="text-blue-700"
                  >
                    <UserMinus className="mr-2 h-4 w-4" />
                    Unassign Asset
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                {/* SCRAP */}
                <DropdownMenuItem
                  onSelect={() => onScrap(asset.asset_tag_no)}
                  className="text-[#F16D34]"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Scrap Asset
                </DropdownMenuItem>

                {/* DELETE */}
                <DropdownMenuItem
                  onSelect={() => onDelete(asset.asset_tag_no)}
                  className="text-red-700"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Asset
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default AssetRowActions;
