"use client";
import React from "react";
import { useState, useMemo } from "react";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const MaintenanceAssetSelect = ({ assets = [], value, onChange }) => {
  const [open, setOpen] = useState(false);

  const selectedAsset = useMemo(
    () => assets.find((a) => a.asset_tag_no === value),
    [assets, value]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-10 px-3 font-normal"
        >
          <span className={cn(!value && "text-muted-foreground")}>
            {selectedAsset
              ? `${selectedAsset.asset_tag_no} — ${
                  selectedAsset.make || "N/A"
                } ${selectedAsset.model || ""}`
              : "Select asset"}
          </span>
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      {/* ✅ Width matches trigger */}
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput
            placeholder="Search asset by tag, make, or model..."
            className="h-10 px-3 text-sm"
          />

          <CommandList className="max-h-64">
            <CommandEmpty className="py-6 text-sm text-muted-foreground text-center">
              No assets found
            </CommandEmpty>

            <CommandGroup>
              {assets.map((asset) => (
                <CommandItem
                  key={asset.asset_tag_no}
                  value={`${asset.asset_tag_no} ${asset.make || ""} ${
                    asset.model || ""
                  }`}
                  onSelect={() => {
                    onChange(asset.asset_tag_no);
                    setOpen(false);
                  }}
                  className="px-3 py-3 cursor-pointer"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold text-[#161E54]">
                      {asset.asset_tag_no}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {asset.make || "N/A"} {asset.model || ""}
                    </span>
                  </div>

                  <CheckIcon
                    className={cn(
                      "ml-auto h-4 w-4 text-[#161E54]",
                      value === asset.asset_tag_no ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default MaintenanceAssetSelect;
