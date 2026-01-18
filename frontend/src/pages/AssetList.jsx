import React, { useEffect, useState } from "react";

import { fetchAssets } from "../api/asset.api";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

import AssetHistoryModal from "../components/AssetHistoryModal";
import EditAssetModal from "../components/EditAssetModal";
import AssignAssetDialog from "../components/dialogs/AssignAssetDialog";

import AssetTable from "../components/assets/AssetTable";
import AssetFilters from "../components/assets/AssetFilters";
import AssetListActions from "../components/assets/AssetListActions";
import { useDialog } from "@/components/dialogs/useDialog";
import { unassignAssetFromUser } from "@/api/assetAssignment.api";

import { Boxes } from "lucide-react";

const AssetList = () => {
  const { auth } = useAuth();
  const role = auth.role;

  const [assets, setAssets] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    categoryId: "",
    status: "",
  });

  const [showFilters, setShowFilters] = useState(false);

  const [historyAsset, setHistoryAsset] = useState(null);
  const [editAsset, setEditAsset] = useState(null);

  // 🆕 STATE-BASED ASSIGN MODAL (same pattern as EditAssetModal)
  const [assignAsset, setAssignAsset] = useState(null);

  // ONLY use what actually exists
  const { confirm, prompt } = useDialog();

  /* -------- LOAD CATEGORIES -------- */
  useEffect(() => {
    const loadCategories = async () => {
      const res = await api.get("/categories");
      setCategories(res.data.data);
    };
    loadCategories();
  }, []);

  /* -------- LOAD ASSETS -------- */
  const loadAssets = async () => {
    setLoading(true);
    try {
      const data = await fetchAssets(filters);
      setAssets(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssets();
  }, [filters]);

  /* -------- ASSIGN ASSET -------- */
  const handleAssign = (asset) => {
    setAssignAsset(asset);
  };

  /* -------- SCRAP -------- */
  const handleScrap = async (assetTag) => {
    const ok = await confirm({
      title: "Scrap Asset",
      description:
        "This asset will be permanently scrapped and cannot be recovered.",
      confirmText: "Scrap Asset",
      destructive: true,
    });

    if (!ok) return;

    const reason = await prompt({
      title: "Scrap Reason",
      description: "Please provide a reason for scrapping this asset.",
      placeholder: "Enter scrap reason...",
      confirmText: "Confirm Scrap",
    });

    if (!reason) return;

    await api.patch(`/assets/${encodeURIComponent(assetTag)}/scrap`, {
      reason,
    });

    loadAssets();
  };

  /* -------- DELETE -------- */
  const handleDelete = async (assetTag) => {
    const ok = await confirm({
      title: "Delete Asset",
      description:
        "This will permanently delete this asset. This action cannot be undone.",
      confirmText: "Delete",
      destructive: true,
    });

    if (!ok) return;

    await api.delete(`/assets/${encodeURIComponent(assetTag)}`);
    loadAssets();
  };

  const handleUnassign = async (asset) => {
    const ok = await confirm({
      title: "Unassign Asset",
      description: `Unassign asset ${asset.asset_tag_no} from current user?`,
      confirmText: "Unassign",
    });

    if (!ok) return;

    await unassignAssetFromUser(asset.asset_tag_no);
    loadAssets();
  };

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <Boxes className="w-7 h-7 text-[#F16D34]" />
        <h1 className="text-2xl font-semibold text-[#161E54]">
          Asset Inventory
        </h1>
      </div>

      {/* ACTION BAR */}
      <AssetListActions
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters((v) => !v)}
        filters={filters}
      />

      {/* FILTER PANEL */}
      {showFilters && (
        <AssetFilters
          categories={categories}
          filters={filters}
          onChange={setFilters}
        />
      )}

      {/* TABLE */}
      <AssetTable
        assets={assets}
        loading={loading}
        role={role}
        onEdit={setEditAsset}
        onViewHistory={setHistoryAsset}
        onScrap={handleScrap}
        onDelete={handleDelete}
        onAssign={setAssignAsset}
        onUnassign={handleUnassign}
      />

      {/* MODALS */}
      {historyAsset && (
        <AssetHistoryModal
          assetTag={historyAsset}
          onClose={() => setHistoryAsset(null)}
        />
      )}

      {editAsset && (
        <EditAssetModal
          asset={editAsset}
          onClose={() => setEditAsset(null)}
          onUpdated={loadAssets}
        />
      )}

      {assignAsset && (
        <AssignAssetDialog
          asset={assignAsset}
          onClose={() => setAssignAsset(null)}
          onUpdated={loadAssets}
        />
      )}
    </div>
  );
};

export default AssetList;
