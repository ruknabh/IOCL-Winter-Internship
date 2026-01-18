import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

const KpiCard = ({
  title,
  value,
  icon: Icon,
  color = "text-foreground",
  clickable = false,
  onClick,
}) => {
  return (
    <Card
      onClick={onClick}
      className={cn(
        "h-full transition-all duration-300",
        clickable &&
          "cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:border-primary/40"
      )}
    >
      {/* HEADER */}
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <p className="text-sm font-medium text-muted-foreground">
          {title}
        </p>

        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
          <Icon className={cn("h-5 w-5", color)} />
        </div>
      </CardHeader>

      {/* CONTENT */}
      <CardContent>
        <div className="flex flex-col gap-1">
          <div className={cn("text-3xl font-bold tracking-tight", color)}>
            {value}
          </div>

          {clickable && (
            <div className="flex items-center gap-1 text-xs font-medium text-primary">
              <span>View details</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default KpiCard;
