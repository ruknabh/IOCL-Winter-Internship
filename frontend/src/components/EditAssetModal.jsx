import React, { useState } from "react";
import api from "../api/axios";
import { X, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EditAssetModal = ({ asset, onClose, onUpdated }) => {
  const [form, setForm] = useState({
    make: asset.make || "",
    model: asset.model || "",
    serial_number: asset.serial_number || "",
    description: asset.description || "",
    warranty_expiry_date: asset.warranty_expiry_date || "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    try {
      const payload = {
        ...form,
        warranty_expiry_date: form.warranty_expiry_date || null,
      };

      await api.put(
        `/assets/${encodeURIComponent(asset.asset_tag_no)}`,
        payload
      );

      onUpdated();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      {/* ⬆️ slightly wider card */}
      <div className="bg-white w-130 rounded-xl p-6 space-y-5">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-[#161E54]">
            Edit Asset — {asset.asset_tag_no}
          </h2>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X className="w-5 h-5 text-gray-500" />
          </Button>
        </div>

        {/* Read-only */}
        <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">
          <div>
            Category: <b>{asset.asset_category_id}</b>
          </div>
          <div>
            Type: <b>{asset.asset_type_id}</b>
          </div>
        </div>

        {/* Editable Fields */}
        <div className="space-y-3">
          <Input
            name="make"
            value={form.make}
            onChange={handleChange}
            placeholder="Make"
          />

          <Input
            name="model"
            value={form.model}
            onChange={handleChange}
            placeholder="Model"
          />

          <Input
            name="serial_number"
            value={form.serial_number}
            onChange={handleChange}
            placeholder="Serial Number"
          />

          <Textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            rows={3}
          />

          <Input
            type="date"
            name="warranty_expiry_date"
            value={form.warranty_expiry_date || ""}
            onChange={handleChange}
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-3">
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-gray-600"
          >
            Cancel
          </Button>

          <Button
            onClick={handleSave}
            className="bg-[#161E54] hover:bg-[#1E2670]"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EditAssetModal;
