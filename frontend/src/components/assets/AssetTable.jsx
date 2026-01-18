import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Wrench } from "lucide-react";

import AssetRowActions from "./AssetRowActions";

const STATUS_UI = {
  AVAILABLE: {
    label: "Available",
    className: "bg-green-100 text-green-700",
  },
  ASSIGNED: {
    label: "Assigned",
    className: "bg-blue-100 text-blue-700",
  },
  MAINTENANCE: {
    label: "Maintenance",
    className: "bg-yellow-100 text-yellow-800",
  },
  SCRAP: {
    label: "Scrap",
    className: "bg-red-100 text-red-700",
  },
};

const AssetTable = ({
  assets,
  loading,
  role,
  onEdit,
  onViewHistory,
  onScrap,
  onDelete,
  onAssign,
  onUnassign, // 🆕
}) => {
  if (loading) {
    return <div className="p-6">Loading assets…</div>;
  }

  return (
    <div className="rounded-xl border bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Asset</TableHead>
            <TableHead>Make / Model</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {assets.map((asset) => {
            const status = STATUS_UI[asset.asset_status];

            return (
              <TableRow key={asset.asset_tag_no}>
                <TableCell>{asset.asset_tag_no}</TableCell>

                <TableCell>
                  {asset.make || "—"} {asset.model || ""}
                </TableCell>

                <TableCell>
                  <Badge className={status?.className}>
                    {status?.label}
                  </Badge>

                  {asset.asset_status === "MAINTENANCE" && (
                    <div className="text-xs text-yellow-700 mt-1 flex items-center gap-1">
                      <Wrench className="h-3 w-3" />
                      Locked
                    </div>
                  )}
                </TableCell>

                <TableCell>
                  {asset.issued_to_user_id || "—"}
                </TableCell>

                <TableCell className="text-right">
                  <AssetRowActions
                    asset={asset}
                    role={role}
                    onEdit={onEdit}
                    onViewHistory={onViewHistory}
                    onScrap={onScrap}
                    onDelete={onDelete}
                    onAssign={onAssign}
                    onUnassign={onUnassign}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default AssetTable;
