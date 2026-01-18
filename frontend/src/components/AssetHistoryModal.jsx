import React, { useEffect, useState } from "react";
import { fetchAssetHistory } from "../api/assetHistory.api";
import {
  X,
  History,
  Package,
  User,
  Wrench,
  CalendarCheck,
  Download,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const statusStyles = {
  OPEN: "bg-red-100 text-red-700",
  IN_PROGRESS: "bg-yellow-100 text-yellow-800",
  RESOLVED: "bg-green-100 text-green-700",
};

const AssetHistoryModal = ({ assetTag, onClose }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!assetTag) return;

    setLoading(true);
    setData(null);

    const load = async () => {
      try {
        const res = await fetchAssetHistory(assetTag);
        setData(res);
      } catch (err) {
        console.error("Failed to load asset history", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [assetTag]);

  if (!assetTag) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="bg-white w-full max-w-5xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl border-t-4 border-[#F16D34]">
        
        {/* 🔷 HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div className="flex items-center gap-3">
            <History className="w-6 h-6 text-[#F16D34]" />
            <div>
              <h2 className="text-lg font-semibold text-[#161E54]">
                Asset History
              </h2>
              <p className="text-sm text-gray-500">{assetTag}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                window.open(
                  `http://localhost:5000/api/assets/${encodeURIComponent(
                    assetTag
                  )}/history/export/pdf`,
                  "_blank"
                )
              }
              className="text-[#161E54]"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              title="Close"
            >
              <X className="w-5 h-5 text-gray-600" />
            </Button>
          </div>
        </div>

        {/* 🔷 BODY */}
        <div className="p-6 space-y-8">
          {loading || !data ? (
            <p className="text-sm text-gray-500">
              Loading asset history…
            </p>
          ) : (
            <>
              {/* 🔹 ASSET DETAILS */}
              <div className="bg-gray-50 border rounded-lg p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#161E54] mb-4">
                  <Package className="w-4 h-4 text-[#F16D34]" />
                  Asset Overview
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                  <Detail label="Current Status" value={data.asset?.asset_status} />
                  <Detail
                    label="Issued To"
                    value={data.asset?.issued_to_user_id || "—"}
                    icon={<User className="w-4 h-4" />}
                  />
                  <Detail label="Make" value={data.asset?.make || "—"} />
                  <Detail label="Model" value={data.asset?.model || "—"} />
                </div>
              </div>

              {/* 🔹 MAINTENANCE HISTORY */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#161E54] mb-3">
                  <Wrench className="w-4 h-4 text-[#F16D34]" />
                  Maintenance Timeline
                </h3>

                {data.maintenance?.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No maintenance records found.
                  </p>
                ) : (
                  <div className="overflow-x-auto border rounded-lg">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-100 text-gray-600">
                        <tr>
                          <th className="px-4 py-3 text-left">Reported On</th>
                          <th className="px-4 py-3 text-left">
                            Issue Description
                          </th>
                          <th className="px-4 py-3 text-left">Status</th>
                          <th className="px-4 py-3 text-left">Resolved On</th>
                        </tr>
                      </thead>

                      <tbody>
                        {data.maintenance.map((m) => (
                          <tr
                            key={m.complaint_id}
                            className="border-t hover:bg-gray-50 transition"
                          >
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="flex items-center gap-2 text-gray-600">
                                <CalendarCheck className="w-4 h-4" />
                                {new Date(
                                  m.complaint_date
                                ).toLocaleDateString()}
                              </div>
                            </td>

                            <td className="px-4 py-3">
                              {m.complaint_description}
                            </td>

                            <td className="px-4 py-3">
                              <span
                                className={`text-xs px-2 py-1 rounded font-medium ${
                                  statusStyles[m.maintenance_status] ||
                                  "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {m.maintenance_status}
                              </span>
                            </td>

                            <td className="px-4 py-3">
                              {m.resolved_date
                                ? new Date(m.resolved_date).toLocaleDateString()
                                : "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* 🔹 SMALL DETAIL COMPONENT */
const Detail = ({ label, value, icon }) => (
  <div>
    <p className="text-xs text-gray-500 flex items-center gap-1 mb-1">
      {icon}
      {label}
    </p>
    <p className="font-medium text-[#161E54]">{value}</p>
  </div>
);

export default AssetHistoryModal;
