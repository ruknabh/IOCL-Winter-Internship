import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Wrench } from "lucide-react";

const MAINT_COLORS = {
  OPEN: "#dc2626",
  IN_PROGRESS: "#f59e0b",
  RESOLVED: "#16a34a",
};

/* 🔹 SHADCN-STYLE TOOLTIP */
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const { status, count } = payload[0].payload;

  return (
    <div className="rounded-lg border bg-background px-4 py-3 shadow-sm">
      <div className="flex items-center gap-2 mb-1">
        <Wrench className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">
          {status.replace("_", " ")}
        </span>
      </div>

      <div className="text-xs text-muted-foreground">Total Records</div>

      <div className="text-lg font-semibold text-foreground">{count}</div>
    </div>
  );
};

const MaintenanceStatusCard = ({ data }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wrench className="h-5 w-5 text-[#F16D34]" />
          Maintenance Status
        </CardTitle>
        <CardDescription>Current maintenance workload overview</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              barCategoryGap={32}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <XAxis
                dataKey="status"
                tick={{ fontSize: 12, fill: "#6b7280" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12, fill: "#6b7280" }}
                axisLine={true}
                tickLine={false}
              />

              <Tooltip content={<CustomTooltip />} cursor={false} />

              <Bar
                dataKey="count"
                radius={[6, 6, 0, 0]}
                isAnimationActive={false}
                activeBar={{
                  fillOpacity: 0.8,
                  strokeWidth: 0,
                }}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={MAINT_COLORS[entry.status] || "#cbd5f5"}
                    fillOpacity={0.9}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 🔹 LEGEND */}
        <div className="mt-5 flex flex-wrap gap-5 text-sm">
          {Object.entries(MAINT_COLORS).map(([status, color]) => (
            <div key={status} className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: color }}
              />
              <span className="text-muted-foreground">
                {status.replace("_", " ")}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MaintenanceStatusCard;
