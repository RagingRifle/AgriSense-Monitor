import * as React from "react";
import { motion } from "framer-motion";
import { Droplets, LineChart, Sparkles, Wheat } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useActiveField, useAppState, useCropById } from "@/state/app-state";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart as RLineChart,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";

function sumLitersByField(irrigation: any[], fieldIds: string[]) {
  const sums: Record<string, number> = {};
  for (const id of fieldIds) sums[id] = 0;
  for (const e of irrigation) {
    if (sums[e.fieldId] !== undefined) sums[e.fieldId] += e.liters;
  }
  return sums;
}

export default function AnalyticsPage() {
  const { fields, irrigation, yields } = useAppState();
  const field = useActiveField();
  const crop = useCropById(field?.cropId ?? "");

  const fieldIds = fields.map((f) => f.id);
  const litersBy = sumLitersByField(irrigation, fieldIds);

  const waterBars = fields.map((f) => ({
    field: f.name,
    liters: litersBy[f.id] ?? 0,
  }));

  const yieldBars = fields.map((f) => ({
    field: f.name,
    yieldKg: yields.filter((y) => y.fieldId === f.id).reduce((s, y) => s + y.yieldKg, 0),
  }));

  const seasonalSeries = [
    { season: "2025 LR", yieldKg: 2470, waterL: 1630 },
    { season: "2025 SR", yieldKg: 1850, waterL: 1410 },
    { season: "2026 LR", yieldKg: 2450, waterL: 1700 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-analytics"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-analytics">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-analytics-title">Analytics</div>
          <div className="text-sm text-muted-foreground" data-testid="text-analytics-subtitle">
            Water usage and crop performance across fields.
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="rounded-full" data-testid="badge-analytics-crop">{crop?.name ?? "Crop"}</Badge>
          <Badge variant="secondary" className="rounded-full" data-testid="badge-analytics-scope">All fields</Badge>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2" data-testid="grid-analytics">
        <Card className="agri-glass rounded-3xl p-5" data-testid="card-analytics-water">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-water-title">Water usage</div>
              <div className="text-xs text-muted-foreground" data-testid="text-water-subtitle">Liters logged per field (demo).</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Droplets className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>
          <div className="mt-4 h-64" data-testid="chart-water">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterBars} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                <XAxis dataKey="field" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <RTooltip
                  contentStyle={{
                    background: "hsl(var(--card) / 0.92)",
                    border: "1px solid hsl(var(--border) / 0.6)",
                    borderRadius: 14,
                  }}
                />
                <Legend />
                <Bar dataKey="liters" name="Liters" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-analytics-yield">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-yieldperf-title">Crop performance</div>
              <div className="text-xs text-muted-foreground" data-testid="text-yieldperf-subtitle">Total yield by field (demo).</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Wheat className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>
          <div className="mt-4 h-64" data-testid="chart-yield">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yieldBars} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                <XAxis dataKey="field" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <RTooltip
                  contentStyle={{
                    background: "hsl(var(--card) / 0.92)",
                    border: "1px solid hsl(var(--border) / 0.6)",
                    borderRadius: 14,
                  }}
                />
                <Legend />
                <Bar dataKey="yieldKg" name="Yield (kg)" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-analytics-season">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-season-title">Season trends</div>
              <div className="text-xs text-muted-foreground" data-testid="text-season-subtitle">Yield vs water usage (demo).</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <LineChart className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>

          <Separator className="my-4" />

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="kpi-water-eff">
              <div className="text-xs text-muted-foreground">Water efficiency</div>
              <div className="mt-1 font-serif text-2xl">1.44</div>
              <div className="mt-1 text-xs text-muted-foreground">kg / liter (demo index)</div>
            </div>
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="kpi-yield-stability">
              <div className="text-xs text-muted-foreground">Yield stability</div>
              <div className="mt-1 font-serif text-2xl">High</div>
              <div className="mt-1 text-xs text-muted-foreground">3 seasons</div>
            </div>
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="kpi-risk">
              <div className="text-xs text-muted-foreground">Risk score</div>
              <div className="mt-1 font-serif text-2xl">Medium</div>
              <div className="mt-1 text-xs text-muted-foreground">heat + rain</div>
            </div>
          </div>

          <div className="mt-4 h-72" data-testid="chart-season">
            <ResponsiveContainer width="100%" height="100%">
              <RLineChart data={seasonalSeries} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                <XAxis dataKey="season" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <RTooltip
                  contentStyle={{
                    background: "hsl(var(--card) / 0.92)",
                    border: "1px solid hsl(var(--border) / 0.6)",
                    borderRadius: 14,
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="yieldKg" name="Yield (kg)" stroke="hsl(var(--chart-2))" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="waterL" name="Water (L)" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={false} />
              </RLineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground" data-testid="text-analytics-note">
            <Sparkles className="size-4" />
            In the full product, these charts would be powered by sensors + farmer logs.
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
