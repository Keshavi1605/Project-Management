/**
 * File: components/app/metric-tile.tsx
 * Purpose: Small KPI card used across dashboard and project pages.
 */

import { Card } from "@/components/ui/card";

interface MetricTileProps {
  label: string;
  value: string | number;
  detail: string;
}

export function MetricTile({ label, value, detail }: MetricTileProps) {
  return (
    <Card className="space-y-2">
      <p className="text-xs uppercase tracking-wide opacity-70">{label}</p>
      <p className="text-3xl font-semibold">{value}</p>
      <p className="text-sm opacity-70">{detail}</p>
    </Card>
  );
}
