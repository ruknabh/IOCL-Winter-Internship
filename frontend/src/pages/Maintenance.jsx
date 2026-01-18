import React, { useEffect, useState } from "react";
import { fetchAssets } from "../api/asset.api";
import {
  fetchMaintenanceList,
  createMaintenance,
  resolveMaintenance,
  moveAssetUnderMaintenance,
} from "../api/maintenance.api";
import { useAuth } from "../context/AuthContext";
import { isMaintainer } from "../utils/roleUtils";
import { useSearchParams } from "react-router-dom";

import { Wrench, PlusCircle } from "lucide-react";

import MaintenanceTable from "@/components/maintenance/MaintenanceTable";
import MaintenanceAssetSelect from "@/components/maintenance/MaintenanceAssetSelect";
import { useDialog } from "@/components/dialogs/useDialog";

const Maintenance = () => {
  const { auth } = useAuth();
  const [searchParams] = useSearchParams();
  const filterStatus = searchParams.get("status");

  const [assets, setAssets] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    asset_tag_no: "",
    complaint_description: "",
  });

  const { alert, confirm, prompt } = useDialog();

  /* 🔹 LOAD DATA */
  const loadData = async () => {
    setLoading(true);
    try {
      const [assetsData, maintenanceData] = await Promise.all([
        fetchAssets(),
        fetchMaintenanceList(),
      ]);
      setAssets(assetsData || []);
      setMaintenance(maintenanceData || []);
    } catch (err) {
      console.error("Failed to load maintenance data", err);
      await alert({
        title: "Load Failed",
        description: "Unable to load maintenance data. Please refresh.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  /* 🔹 SUBMIT COMPLAINT */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createMaintenance(form);

      // Always reload to confirm real state
      await loadData();

      await alert({
        title: "Maintenance Raised",
        description: "Maintenance issue has been raised successfully.",
        type: "success",
      });

      setForm({ asset_tag_no: "", complaint_description: "" });
    } catch (err) {
      console.error("Create maintenance error", err);

      // Reload to verify if record actually exists
      await loadData();

      await alert({
        title: "Request Status",
        description:
          err.response?.data?.message ||
          "The request may have been created. Please verify from the list.",
        type: "info",
      });
    }
  };

  /* 🔹 START MAINTENANCE */
  const handleStartMaintenance = async (complaintId) => {
    const ok = await confirm({
      title: "Start Maintenance",
      description: "Move this asset under maintenance?",
      confirmText: "Start",
    });

    if (!ok) return;

    try {
      await moveAssetUnderMaintenance(complaintId);
      await loadData();
    } catch (err) {
      await alert({
        title: "Action Failed",
        description:
          err.response?.data?.message || "Unable to start maintenance.",
        type: "error",
      });
    }
  };

  /* 🔹 RESOLVE MAINTENANCE */
  const handleResolve = async (complaintId) => {
    const remarks = await prompt({
      title: "Resolve Maintenance",
      description:
        "Add resolution remarks before closing this maintenance issue.",
      placeholder: "Enter resolution details...",
      confirmText: "Resolve",
    });

    if (!remarks) return;

    try {
      await resolveMaintenance(complaintId, remarks);
      await loadData();

      await alert({
        title: "Maintenance Resolved",
        description: "The maintenance issue has been resolved successfully.",
        type: "success",
      });
    } catch (err) {
      await alert({
        title: "Resolve Failed",
        description:
          err.response?.data?.message || "Unable to resolve maintenance.",
        type: "error",
      });
    }
  };

  /* 🔹 FILTER */
  const filteredMaintenance =
    filterStatus === "ACTIVE"
      ? maintenance.filter((m) => m.maintenance_status !== "RESOLVED")
      : maintenance;

  return (
    <div className="p-8 space-y-10">
      {/* HEADER */}
      <div className="flex items-center gap-4">
        <Wrench className="w-8 h-8 text-[#F16D34]" />
        <div>
          <h1 className="text-2xl font-semibold text-[#161E54]">
            Maintenance Management
          </h1>
          <p className="text-sm text-gray-500">
            Track, process & resolve asset maintenance issues
          </p>
        </div>
      </div>

      {/* RAISE MAINTENANCE */}
      {!filterStatus && (
        <div className="bg-white border rounded-xl p-6 space-y-4 max-w-xl">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-[#161E54]" />
            <h2 className="font-semibold text-[#161E54]">
              Raise Maintenance Request
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <MaintenanceAssetSelect
              assets={assets}
              value={form.asset_tag_no}
              onChange={(assetTag) =>
                setForm({ ...form, asset_tag_no: assetTag })
              }
            />

            <textarea
              className="w-full border rounded-md px-3 py-2 text-sm resize-none"
              rows={3}
              placeholder="Describe the issue clearly"
              value={form.complaint_description}
              onChange={(e) =>
                setForm({
                  ...form,
                  complaint_description: e.target.value,
                })
              }
              required
            />

            <button className="bg-[#161E54] hover:bg-[#1E2670] text-white px-4 py-2 rounded-md text-sm">
              Submit Request
            </button>
          </form>
        </div>
      )}

      {/* TABLE */}
      <MaintenanceTable
        maintenance={filteredMaintenance}
        loading={loading}
        canMaintain={isMaintainer(auth?.role)}
        onStartMaintenance={handleStartMaintenance}
        onResolve={handleResolve}
      />
    </div>
  );
};

export default Maintenance;
