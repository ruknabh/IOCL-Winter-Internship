import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  fetchDashboardKPIs,
  fetchAssetsByCategory,
  fetchMaintenanceStatus,
} from "@/api/report.api";

import { Boxes, Wrench, UserCheck, Trash, Layers } from "lucide-react";

import KpiGrid from "@/components/dashboard/KpiGrid";
import AssetsByCategoryCard from "@/components/dashboard/AssetsByCategoryCard";
import MaintenanceStatusCard from "@/components/dashboard/MaintenanceStatusCard";

const Dashboard = () => {
  const navigate = useNavigate();

  const [kpis, setKpis] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [maintenanceData, setMaintenanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [kpiRes, categoryRes, maintenanceRes] = await Promise.all([
          fetchDashboardKPIs(),
          fetchAssetsByCategory(),
          fetchMaintenanceStatus(),
        ]);

        setKpis(kpiRes);
        setCategoryData(categoryRes);
        setMaintenanceData(maintenanceRes);
      } catch (err) {
        console.error("Dashboard load failed", err);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-sm text-muted-foreground">
        Loading dashboard insights…
      </div>
    );
  }

  return (
    <div className="space-y-10 p-8">
      <div className="flex items-center gap-4">
        <Layers className="w-8 h-8 text-[#F16D34]" />
        <div>
          <h1 className="text-2xl font-semibold text-[#161E54]">
            Asset Management Dashboard
          </h1>
          <p className="text-sm text-gray-500">
            Overview of assets, usage & maintenance health
          </p>
        </div>
      </div>

      <KpiGrid
        kpis={{
          totalAssets: kpis.totalAssets,
          assignedAssets: kpis.assignedAssets,
          maintenanceAssets: kpis.maintenanceAssets,
          scrapAssets: kpis.scrapAssets,
          icons: {
            totalAssets: Boxes,
            assignedAssets: UserCheck,
            maintenanceAssets: Wrench,
            scrapAssets: Trash,
          },
        }}
        onNavigate={navigate}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <AssetsByCategoryCard data={categoryData} />
        <MaintenanceStatusCard data={maintenanceData} />
      </div>
    </div>
  );
};

export default Dashboard;
