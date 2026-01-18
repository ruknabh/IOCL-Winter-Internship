import React from "react";
import { Button } from "@/components/ui/button";
import { Filter, FileSpreadsheet, FileText } from "lucide-react";

const AssetListActions = ({
  showFilters,
  onToggleFilters,
  filters,
}) => {
  const exportExcelUrl = `http://localhost:5000/api/assets/export/excel?categoryId=${filters.categoryId}&status=${filters.status}`;

  const exportPdfUrl = `http://localhost:5000/api/assets/export/pdf?categoryId=${filters.categoryId}&status=${filters.status}`;

  return (
    <div className="flex items-center justify-between gap-4">
      {/* FILTER TOGGLE */}
      <Button
        variant="outline"
        onClick={onToggleFilters}
        className="flex items-center gap-2"
      >
        <Filter className="h-4 w-4" />
        {showFilters ? "Hide Filters" : "Show Filters"}
      </Button>

      {/* EXPORT ACTIONS */}
      <div className="flex items-center gap-3">
        <Button
          onClick={() => window.open(exportExcelUrl, "_blank")}
          className="flex items-center gap-2"
        >
          <FileSpreadsheet className="h-4 w-4" />
          Export Excel
        </Button>

        <Button
          onClick={() => window.open(exportPdfUrl, "_blank")}
          variant="secondary"
          className="flex items-center gap-2"
        >
          <FileText className="h-4 w-4" />
          Export PDF
        </Button>
      </div>
    </div>
  );
};

export default AssetListActions;
