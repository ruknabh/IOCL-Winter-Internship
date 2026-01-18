import React from "react";
import KpiCard from "./KpiCard";

const KpiGrid = ({ kpis, onNavigate }) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-4 items-stretch">
      <KpiCard
        title="Total Assets"
        value={kpis.totalAssets}
        icon={kpis.icons.totalAssets}
        color="text-primary"
        clickable
        onClick={() => onNavigate("/assets")}
      />

      <KpiCard
        title="Assigned Assets"
        value={kpis.assignedAssets}
        icon={kpis.icons.assignedAssets}
        color="text-blue-700"
        clickable
        onClick={() => onNavigate("/assets?status=ASSIGNED")}
      />

      <KpiCard
        title="Under Maintenance"
        value={kpis.maintenanceAssets}
        icon={kpis.icons.maintenanceAssets}
        color="text-destructive"
        clickable
        onClick={() => onNavigate("/maintenance?status=ACTIVE")}
      />

      <KpiCard
        title="Scrap Assets"
        value={kpis.scrapAssets}
        icon={kpis.icons.scrapAssets}
        color="text-muted-foreground"
        clickable
        onClick={() => onNavigate("/assets?status=SCRAP")}
      />
    </div>
  );
};

export default KpiGrid;
