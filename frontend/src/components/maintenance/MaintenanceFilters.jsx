import React from "react";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

/**
 * Sentinel value for "All"
 * (Radix Select cannot use empty string)
 */
const ALL = "__ALL__";

const MaintenanceFilters = ({ value, onChange }) => {
  return (
    <div className="flex flex-wrap">
      {/* STATUS FILTER */}
      <Select
        value={value || ALL}
        onValueChange={(v) =>
          onChange(v === ALL ? "" : v)
        }
      >
        <SelectTrigger className="w-48">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>

        <SelectContent className="bg-gray-50 border border-gray-200">
          <SelectItem value={ALL}>
            All Status
          </SelectItem>

          <SelectItem value="OPEN">
            Open
          </SelectItem>

          <SelectItem value="IN_PROGRESS">
            In Progress
          </SelectItem>

          <SelectItem value="RESOLVED">
            Resolved
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default MaintenanceFilters;
