import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Boxes } from "lucide-react";

const CATEGORY_COLORS = [
  "#161E54",
  "#2563EB",
  "#16A34A",
  "#9333EA",
  "#DC2626",
  "#F59E0B",
  "#0D9488",
  "#4F46E5",
  "#65A30D",
  "#C026D3",
  "#EA580C",
  "#0284C7",
  "#15803D",
  "#7C3AED",
  "#B45309",
];

/* 🔹 SHADCN-STYLE TOOLTIP */
const CategoryTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  const { asset_category_id, count } = payload[0].payload;

  return (
    <div className="rounded-md border bg-white px-3 py-2 shadow-sm">
      <p className="text-xs text-muted-foreground">{asset_category_id}</p>
      <p className="text-sm font-medium text-[#161E54]">{count} assets</p>
    </div>
  );
};

const AssetsByCategoryCard = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const totalAssets = data.reduce((sum, c) => sum + c.count, 0);

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Boxes className="h-4 w-4 text-[#F16D34]" />
          <CardTitle>Assets by Category</CardTitle>
        </div>
        <CardDescription>
          Distribution of assets across categories
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex items-center gap-6">
          {/* 🔷 PIE */}
          <div className="h-64 w-[55%]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="count"
                  nameKey="asset_category_id"
                  innerRadius={72}
                  outerRadius={100}
                  paddingAngle={3}
                  activeIndex={activeIndex}
                  onMouseEnter={(_, i) => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {data.map((_, i) => (
                    <Cell
                      key={i}
                      fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]}
                      fillOpacity={
                        activeIndex === null || activeIndex === i ? 0.9 : 0.9
                      }
                    />
                  ))}
                </Pie>

                {/* CENTER LABEL */}
                <text
                  x="50%"
                  y="46%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-[#161E54] text-lg font-semibold"
                >
                  {totalAssets}
                </text>
                <text
                  x="50%"
                  y="56%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-muted-foreground text-sm"
                >
                  Total Assets
                </text>

                {/* ✅ NO GREY BACKGROUND */}
                <Tooltip content={<CategoryTooltip />} cursor={false} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* 🔷 LEGEND */}
          <div className="flex-1 space-y-2">
            {data.map((c, i) => (
              <div
                key={c.asset_category_id}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor:
                        CATEGORY_COLORS[i % CATEGORY_COLORS.length],
                    }}
                  />
                  <span className="text-muted-foreground">
                    {c.asset_category_id}
                  </span>
                </div>

                <span className="font-medium text-[#161E54]">{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AssetsByCategoryCard;
