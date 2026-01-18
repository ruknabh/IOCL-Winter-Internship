import React, { useEffect, useState } from "react";
import {
  assignAssetToUser,
  unassignAssetFromUser,
  getAssetAssignment,
} from "@/api/assetAssignment.api";

import { X, UserPlus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Command,
  CommandInput,
  CommandList,
  CommandItem,
  CommandEmpty,
  CommandGroup,
} from "@/components/ui/command";

import { useDialog } from "@/components/dialogs/useDialog";
import useUserSearch from "@/hooks/useUserSearch";

const AssignAssetDialog = ({ asset, onClose, onUpdated }) => {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [currentAssignment, setCurrentAssignment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { users, loading: searching } = useUserSearch(search);
  const { confirm } = useDialog();

  /* -------- LOAD CURRENT ASSIGNMENT -------- */
  useEffect(() => {
    const loadAssignment = async () => {
      try {
        const res = await getAssetAssignment(asset.asset_tag_no);
        setCurrentAssignment(res.data);
      } catch {
        setCurrentAssignment(null);
      }
    };
    loadAssignment();
  }, [asset.asset_tag_no]);

  /* -------- ASSIGN (WITH CONFIRMATION) -------- */
  const handleAssign = async () => {
    if (!selectedUser || !startDate || !endDate) {
      setError("All fields are required");
      return;
    }

    const ok = await confirm({
      title: "Confirm Asset Assignment",
      description: `Are you sure you want to assign asset "${asset.asset_tag_no}" to ${selectedUser.full_name}?`,
      confirmText: "Assign Asset",
    });

    if (!ok) return;

    try {
      setLoading(true);
      await assignAssetToUser({
        assetTag: asset.asset_tag_no,
        userId: selectedUser.user_id,
        startDate,
        endDate,
      });

      onUpdated();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Assignment failed");
    } finally {
      setLoading(false);
    }
  };

  /* -------- UNASSIGN -------- */
  const handleUnassign = async () => {
    try {
      setLoading(true);
      await unassignAssetFromUser(asset.asset_tag_no);
      onUpdated();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Unassign failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white w-130 rounded-xl p-6 space-y-6">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-[#161E54]">
            Assign Asset
          </h2>

          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5 text-gray-500" />
          </Button>
        </div>

        {/* READ-ONLY ASSET DETAILS */}
        <div className="rounded-md border bg-gray-50 p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            Asset Details
          </h3>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <div>
              <span className="text-gray-500">Asset Tag:</span>{" "}
              <b>{asset.asset_tag_no}</b>
            </div>

            <div>
              <span className="text-gray-500">Status:</span>{" "}
              <b>{asset.asset_status}</b>
            </div>

            <div>
              <span className="text-gray-500">Category:</span>{" "}
              <b>{asset.asset_category_id}</b>
            </div>

            <div>
              <span className="text-gray-500">Type:</span>{" "}
              <b>{asset.asset_type_id}</b>
            </div>

            {asset.make && (
              <div>
                <span className="text-gray-500">Make:</span>{" "}
                <b>{asset.make}</b>
              </div>
            )}

            {asset.model && (
              <div>
                <span className="text-gray-500">Model:</span>{" "}
                <b>{asset.model}</b>
              </div>
            )}

            {asset.serial_number && (
              <div className="col-span-2">
                <span className="text-gray-500">Serial No:</span>{" "}
                <b>{asset.serial_number}</b>
              </div>
            )}
          </div>
        </div>

        {/* CURRENT ASSIGNMENT */}
        {currentAssignment?.user_id && (
          <div className="rounded-md bg-blue-50 p-3 text-sm text-blue-800">
            Currently assigned to{" "}
            <b>{currentAssignment.full_name}</b> (
            {currentAssignment.user_id})
          </div>
        )}

        {/* USER COMBOBOX */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Select User
          </label>

          <div className="border rounded-md">
            <Command>
              <CommandInput
                placeholder="Search user by name or ID..."
                value={search}
                onValueChange={setSearch}
              />

              <CommandList>
                <CommandEmpty>
                  {searching ? "Searching…" : "No users found"}
                </CommandEmpty>

                <CommandGroup>
                  {users.map((u) => (
                    <CommandItem
                      key={u.user_id}
                      onSelect={() => {
                        setSelectedUser(u);
                        setSearch(u.full_name);
                      }}
                      className="flex items-center justify-between"
                    >
                      <span>
                        {u.full_name} ({u.user_id})
                      </span>

                      {selectedUser?.user_id === u.user_id && (
                        <Check className="h-4 w-4 text-green-600" />
                      )}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </div>

        {/* ASSIGNMENT DATES */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Assignment Date
            </label>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Till Date
            </label>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="text-sm text-red-600">{error}</div>
        )}

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-3">
          {currentAssignment?.user_id && (
            <Button
              variant="outline"
              onClick={handleUnassign}
              disabled={loading}
            >
              Unassign
            </Button>
          )}

          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>

          <Button
            onClick={handleAssign}
            disabled={loading}
            className="bg-[#161E54] hover:bg-[#1E2670]"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Assign
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AssignAssetDialog;
