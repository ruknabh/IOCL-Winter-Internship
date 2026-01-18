import React, { useMemo } from "react";
import { Layers, Boxes, Factory, Cpu, Hash } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

/* ─────────────────────────────── */
/* CONSTANTS */
/* ─────────────────────────────── */

const NONE = "__NONE__";

/* Same priority logic as AssetFilters */
const CATEGORY_PRIORITY = [
  "desktop",
  "pc",
  "laptop",
  "printer",
  "network",
  "networking",
  "accessory",
  "accessories",
  "other",
  "others",
  "misc",
  "miscellaneous",
];

/* ─────────────────────────────── */

const AddAssetForm = ({
  categories,
  types,
  form,
  onChange,
  onSubmit,
  onCancel,
}) => {
  /* 🔹 Sort categories using standard hierarchy */
  const sortedCategories = useMemo(() => {
    const miscKeywords = ["other", "others", "misc", "miscellaneous"];

    const primary = [];
    const misc = [];

    categories.forEach((cat) => {
      const name = cat.category_name.toLowerCase();

      const isMisc = miscKeywords.some((k) => name.includes(k));

      if (isMisc) {
        misc.push(cat);
      } else {
        primary.push(cat);
      }
    });

    const rankedPrimary = primary
      .map((cat) => {
        const name = cat.category_name.toLowerCase();

        const rank = CATEGORY_PRIORITY.findIndex((key) => name.includes(key));

        return {
          ...cat,
          _rank: rank === -1 ? CATEGORY_PRIORITY.length : rank,
        };
      })
      .sort((a, b) => a._rank - b._rank)
      .map(({ _rank, ...rest }) => rest);

    return [...rankedPrimary, ...misc];
  }, [categories]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <form onSubmit={onSubmit} className="p-8 space-y-6">
        {/* CATEGORY */}
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
            <Layers className="w-4 h-4" />
            Asset Category
          </label>

          <Select
            value={form.asset_category_id || NONE}
            onValueChange={(value) =>
              onChange({
                target: {
                  name: "asset_category_id",
                  value: value === NONE ? "" : value,
                },
              })
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>

            <SelectContent className="bg-gray-50 border border-gray-200 max-h-64 overflow-y-auto">
              <SelectItem value={NONE}>Select Category</SelectItem>

              {sortedCategories.map((c) => (
                <SelectItem
                  key={c.asset_category_id}
                  value={c.asset_category_id}
                >
                  {c.category_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* TYPE */}
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
            <Boxes className="w-4 h-4" />
            Asset Type
          </label>

          <Select
            value={form.asset_type_id || NONE}
            onValueChange={(value) =>
              onChange({
                target: {
                  name: "asset_type_id",
                  value: value === NONE ? "" : value,
                },
              })
            }
            disabled={!types.length}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Type" />
            </SelectTrigger>

            <SelectContent className="bg-gray-50 border border-gray-200 max-h-64 overflow-y-auto">
              <SelectItem value={NONE}>Select Type</SelectItem>

              {types.map((t) => (
                <SelectItem key={t.asset_type_id} value={t.asset_type_id}>
                  {t.type_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* MAKE + MODEL */}
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
              <Factory className="w-4 h-4" />
              Make
            </label>
            <Input
              name="make"
              value={form.make}
              onChange={onChange}
              placeholder="e.g. Lenovo"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
              <Cpu className="w-4 h-4" />
              Model
            </label>
            <Input
              name="model"
              value={form.model}
              onChange={onChange}
              placeholder="e.g. ThinkPad X1"
            />
          </div>
        </div>

        {/* SERIAL NUMBER */}
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center gap-2 mb-1">
            <Hash className="w-4 h-4" />
            Serial Number
          </label>
          <Input
            name="serial_number"
            value={form.serial_number}
            onChange={onChange}
            placeholder="Manufacturer serial number"
          />
        </div>

        {/* ACTIONS */}
        <div className="pt-4 flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>

          <Button
            type="submit"
            className="bg-[#F16D34] hover:bg-[#e35f2c] text-white"
          >
            Save Asset
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddAssetForm;
