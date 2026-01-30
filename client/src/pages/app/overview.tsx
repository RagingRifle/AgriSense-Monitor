import * as React from "react";
import { motion } from "framer-motion";
import { CloudRain, Droplets, Gauge, Leaf, Sprout, Thermometer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useActiveField, useAppState, useCropById } from "@/state/app-state";
import { demo } from "@/state/demo-data";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";

function MetricCard(props: { title: string; value: string; hint: string; icon: React.ReactNode; badge: string; testId: string }) {
  return (
    <Card className="agri-glass rounded-3xl p-5" data-testid={props.testId}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-muted-foreground" data-testid={`${props.testId}-title`}>{props.title}</div>
          <div className="font-serif text-2xl tracking-tight" data-testid={`${props.testId}-value`}>{props.value}</div>
          <div className="text-xs text-muted-foreground" data-testid={`${props.testId}-hint`}>{props.hint}</div>
        </div>
        <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">{props.icon}</div>
      </div>
      <div className="mt-4">
        <Badge variant="secondary" className="rounded-full" data-testid={`${props.testId}-badge`}>{props.badge}</Badge>
      </div>
    </Card>
  );
}

function ChartCard(props: { title: string; subtitle: string; children: React.ReactNode; testId: string }) {
  return (
    <Card className="agri-glass rounded-3xl p-5" data-testid={props.testId}>
      <div className="space-y-1">
        <div className="text-sm font-medium" data-testid={`${props.testId}-title`}>{props.title}</div>
        <div className="text-xs text-muted-foreground" data-testid={`${props.testId}-subtitle`}>{props.subtitle}</div>
      </div>
      <div className="mt-4 h-56" data-testid={`${props.testId}-chart`}>{props.children}</div>
    </Card>
  );
}

export default function OverviewPage() {
  const field = useActiveField();
  const { fields } = useAppState();
  const crop = useCropById(field?.cropId ?? "");

  const soil = demo.soilByField[field?.id ?? "p1"] ?? demo.soilByField.p1;
  const weather = demo.weatherByField[field?.id ?? "p1"] ?? demo.weatherByField.p1;

  const moistureNow = soil[soil.length - 1]?.moisturePct ?? 31;
  const phNow = soil[soil.length - 1]?.ph ?? 6.6;
  const ecNow = soil[soil.length - 1]?.ec ?? 1.2;

  const rainNext = weather.reduce((sum, p) => sum + p.rainMm, 0);
  const tempPeak = Math.max(...weather.map((p) => p.tempC));

  const irrigationType = fields.find((f) => f.id === field?.id)?.irrigationType ?? "Manual";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-overview"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-overview">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-overview-title">Overview</div>
          <div className="text-sm text-muted-foreground" data-testid="text-overview-subtitle">
            A quick scan of what matters for this field.
          </div>
        </div>
        <div className="flex items-center gap-2" data-testid="badge-field">
          <Badge variant="secondary" className="rounded-full" data-testid="badge-irrigation-type">
            {irrigationType}
          </Badge>
          <Badge variant="secondary" className="rounded-full" data-testid="badge-crop">
            {crop?.name ?? "Crop"}
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-testid="grid-metrics">
        <MetricCard title="Soil moisture" value={`${moistureNow}%`} hint="Target 25–35%" badge={moistureNow < 25 ? "Irrigate" : moistureNow > 35 ? "Too wet" : "Optimal"} icon={<Droplets className="size-5 text-primary" strokeWidth={2.2} />} testId="card-metric-moisture" />
        <MetricCard title="Soil pH" value={phNow.toFixed(1)} hint="Target 6.0–7.0" badge={phNow < 6 ? "Acidic" : phNow > 7 ? "Alkaline" : "In range"} icon={<Leaf className="size-5 text-primary" strokeWidth={2.2} />} testId="card-metric-ph" />
        <MetricCard title="EC" value={`${ecNow.toFixed(1)} dS/m`} hint="Salinity signal" badge={ecNow > 1.7 ? "High" : "Normal"} icon={<Gauge className="size-5 text-primary" strokeWidth={2.2} />} testId="card-metric-ec" />
        <MetricCard title="Weather" value={`${tempPeak}°C`} hint="Peak today" badge={rainNext > 4 ? "Rain window" : "Clear"} icon={<CloudRain className="size-5 text-primary" strokeWidth={2.2} />} testId="card-metric-weather" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2" data-testid="grid-charts">
        <ChartCard title="Moisture trend" subtitle="Last 7 days" testId="card-chart-moisture">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={soil} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.38} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <RTooltip
                contentStyle={{
                  background: "hsl(var(--card) / 0.92)",
                  border: "1px solid hsl(var(--border) / 0.6)",
                  borderRadius: 14,
                }}
              />
              <Area type="monotone" dataKey="moisturePct" stroke="hsl(var(--primary))" fill="url(#m1)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Hourly forecast" subtitle="Temp + rain" testId="card-chart-forecast">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weather} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
              <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
              <XAxis dataKey="time" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <RTooltip
                contentStyle={{
                  background: "hsl(var(--card) / 0.92)",
                  border: "1px solid hsl(var(--border) / 0.6)",
                  borderRadius: 14,
                }}
              />
              <Legend />
              <Bar dataKey="tempC" name="Temp (°C)" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
              <Bar dataKey="rainMm" name="Rain (mm)" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-crop">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-crop">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-medium" data-testid="text-crop-title">Crop profile</div>
              <div className="text-xs text-muted-foreground" data-testid="text-crop-subtitle">
                Stage, harvest window, and notes.
              </div>
            </div>
            <Badge variant="secondary" className="rounded-full" data-testid="badge-variety">
              {crop?.variety ?? "Variety"}
            </Badge>
          </div>

          <Separator className="my-4" />

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Planted</div>
              <div className="mt-1 font-medium" data-testid="text-planted">{crop?.plantedOn ?? "—"}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Expected harvest</div>
              <div className="mt-1 font-medium" data-testid="text-harvest">{crop?.expectedHarvestOn ?? "—"}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Current stage</div>
              <div className="mt-1 font-medium" data-testid="text-stage">{crop?.stages?.[2]?.name ?? "—"}</div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border bg-background/40 p-4" data-testid="card-crop-note">
            <div className="flex items-center gap-2 text-sm font-medium"><Sprout className="size-4 text-primary" /> Notes</div>
            <div className="mt-2 text-sm text-muted-foreground" data-testid="text-crop-notes">{crop?.notes ?? "—"}</div>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-recommendations">
          <div className="flex items-center gap-2 text-sm font-medium"><Thermometer className="size-4 text-primary" /> Quick recommendations</div>
          <div className="mt-3 grid gap-3" data-testid="list-recs">
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="rec-1">
              <div className="text-sm font-medium">Irrigation window</div>
              <div className="mt-1 text-sm text-muted-foreground">Top-up tonight if moisture stays below 28%.</div>
            </div>
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="rec-2">
              <div className="text-sm font-medium">Spray timing</div>
              <div className="mt-1 text-sm text-muted-foreground">Avoid 15:00–18:00 on rain forecast.</div>
            </div>
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="rec-3">
              <div className="text-sm font-medium">Scout risk</div>
              <div className="mt-1 text-sm text-muted-foreground">Check leaf damage on edges after rainfall.</div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="agri-glass rounded-3xl p-5" data-testid="card-health">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium" data-testid="text-health-title">Field health index</div>
            <div className="text-xs text-muted-foreground" data-testid="text-health-subtitle">Combined moisture, weather, and crop risk.</div>
          </div>
          <Badge className="rounded-full" variant="secondary" data-testid="badge-health">86%</Badge>
        </div>
        <div className="mt-4" data-testid="progress-health">
          <Progress value={86} />
        </div>
      </Card>
    </motion.div>
  );
}
