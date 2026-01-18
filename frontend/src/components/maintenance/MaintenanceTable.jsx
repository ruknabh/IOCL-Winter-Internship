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

import MaintenanceRowActions from "./MaintenanceRowActions";
import { useMemo, useState } from "react";
import MaintenanceFilters from "./MaintenanceFilters";

/* ---------------- STATUS UI CONFIG ---------------- */
const STATUS_UI = {
  OPEN: {
    label: "Open",
    className: "bg-red-100 text-red-700 border-red-200",
  },
  IN_PROGRESS: {
    label: "In Progress",
    className: "bg-yellow-100 text-yellow-800 border-yellow-200",
  },
  RESOLVED: {
    label: "Resolved",
    className: "bg-green-100 text-green-700 border-green-200",
  },
};

const MaintenanceTable = ({
  maintenance,
  loading,
  onStartMaintenance,
  onResolve,
  canMaintain,
}) => {
  const [statusFilter, setStatusFilter] = useState("");
  const filteredMaintenance = useMemo(() => {
    if (!statusFilter) return maintenance;

    return maintenance.filter((m) => {
      const displayStatus =
        m.maintenance_status === "OPEN" && m.is_active === 1
          ? "IN_PROGRESS"
          : m.maintenance_status;

      return displayStatus === statusFilter;
    });
  }, [maintenance, statusFilter]);

  return (
    <div className="rounded-xl border bg-white overflow-hidden">
      {/* 🔷 HEADER (ADDED) */}
      <div className="px-6 py-4 border-b flex items-center justify-between">
        <h2 className="font-semibold text-[#161E54]">Maintenance Records</h2>

        <MaintenanceFilters value={statusFilter} onChange={setStatusFilter} />
      </div>

      {/* 🔷 STATES */}
      {loading ? (
        <div className="p-6 text-sm text-gray-500">Loading records…</div>
      ) : !maintenance.length ? (
        <div className="p-6 text-sm text-gray-500">
          No maintenance records found.
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Issue</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Asset State</TableHead>
              <TableHead className="text-left">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredMaintenance.map((m) => {

              const displayStatus =
                m.maintenance_status === "OPEN" && m.is_active === 1
                  ? "IN_PROGRESS"
                  : m.maintenance_status;

              const status = STATUS_UI[displayStatus];

              return (
                <TableRow key={m.complaint_id}>
                  <TableCell className="font-medium">
                    {m.asset_tag_no}
                  </TableCell>

                  <TableCell>
                    {new Date(m.complaint_date).toLocaleDateString()}
                  </TableCell>

                  <TableCell>{m.complaint_description}</TableCell>

                  {/* STATUS */}
                  <TableCell>
                    <Badge variant="outline" className={status?.className}>
                      {status?.label || displayStatus}
                    </Badge>
                  </TableCell>

                  {/* ASSET STATE */}
                  <TableCell>{m.asset_status}</TableCell>

                  {/* ACTIONS */}
                  <TableCell>
                    <MaintenanceRowActions
                      maintenance={m}
                      canMaintain={canMaintain}
                      onStartMaintenance={onStartMaintenance}
                      onResolve={onResolve}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default MaintenanceTable;
