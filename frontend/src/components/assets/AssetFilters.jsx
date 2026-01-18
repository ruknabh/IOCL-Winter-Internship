import React, { useMemo } from "react";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const ALL_CATEGORIES = "__ALL__";

const CATEGORY_PRIORITY = [
  "desktop",
  "pc",
  "laptop",
  "printer",
  "network",
  "networking",
  "accessory",
  "accessories",
];

const MISC_KEYS = ["other", "others", "misc", "miscellaneous"];

const AssetFilters = ({ categories, filters, onChange }) => {
  const sortedCategories = useMemo(() => {
    const mapped = categories.map((cat) => {
      const name = cat.category_name.toLowerCase();

      const isMisc = MISC_KEYS.some((k) => name.includes(k));
      const priorityIndex = CATEGORY_PRIORITY.findIndex((k) =>
        name.includes(k)
      );

      return {
        ...cat,
        _group: isMisc ? 3 : priorityIndex !== -1 ? 1 : 2,
        _order: priorityIndex === -1 ? 999 : priorityIndex,
      };
    });

    return mapped
      .sort((a, b) => {
        if (a._group !== b._group) return a._group - b._group;
        return a._order - b._order;
      })
      .map(({ _group, _order, ...rest }) => rest);
  }, [categories]);

  return (
    <div className="flex flex-wrap gap-3 rounded-lg border bg-white p-3 shadow-sm">
      {/* CATEGORY FILTER */}
      <Select
        value={filters.categoryId || ALL_CATEGORIES}
        onValueChange={(value) =>
          onChange({
            ...filters,
            categoryId: value === ALL_CATEGORIES ? "" : value,
          })
        }
      >
        <SelectTrigger className="w-52 h-9 text-sm">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>

        <SelectContent className="bg-gray-50 border border-gray-200 max-h-80 overflow-y-auto">
          <SelectItem value={ALL_CATEGORIES}>
            All Categories
          </SelectItem>

          {sortedCategories.map((cat) => (
            <SelectItem
              key={cat.asset_category_id}
              value={cat.asset_category_id}
              className="text-sm"
            >
              {cat.category_name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* STATUS FILTER */}
      <Select
        value={filters.status || ALL_CATEGORIES}
        onValueChange={(value) =>
          onChange({
            ...filters,
            status: value === ALL_CATEGORIES ? "" : value,
          })
        }
      >
        <SelectTrigger className="w-44 h-9 text-sm">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>

        <SelectContent className="bg-gray-50 border border-gray-200">
          <SelectItem value={ALL_CATEGORIES}>
            All Status
          </SelectItem>

          <SelectItem value="AVAILABLE">Available</SelectItem>
          <SelectItem value="ASSIGNED">Assigned</SelectItem>
          <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
          <SelectItem value="SCRAP">Scrap</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default AssetFilters;
