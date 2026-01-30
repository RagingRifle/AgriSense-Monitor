import * as React from "react";
import { motion } from "framer-motion";
import {
  Battery,
  CloudRain,
  Droplets,
  Gauge,
  Leaf,
  LogOut,
  MapPin,
  Sprout,
  Sun,
  Thermometer,
  Wheat,
} from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useAuth } from "@/state/auth";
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

type MetricCardProps = {
  title: string;
  value: string;
  hint: string;
  icon: React.ReactNode;
  badge?: string;
  testId: string;
};

function MetricCard(props: MetricCardProps) {
  return (
    <Card className="agri-glass rounded-3xl p-5" data-testid={props.testId}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-medium text-muted-foreground" data-testid={`${props.testId}-title`}>
            {props.title}
          </div>
          <div className="font-serif text-2xl tracking-tight" data-testid={`${props.testId}-value`}>
            {props.value}
          </div>
          <div className="text-xs text-muted-foreground" data-testid={`${props.testId}-hint`}>
            {props.hint}
          </div>
        </div>
        <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
          {props.icon}
        </div>
      </div>
      {props.badge ? (
        <div className="mt-4">
          <Badge variant="secondary" className="rounded-full" data-testid={`${props.testId}-badge`}>
            {props.badge}
          </Badge>
        </div>
      ) : null}
    </Card>
  );
}

function TopBar() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-3" data-testid="header-brand">
          <div className="grid size-10 place-items-center rounded-xl bg-primary/12 ring-1 ring-primary/20">
            <Sprout className="size-5 text-primary" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <div className="font-serif text-lg tracking-tight">AgriSense</div>
            <div className="text-xs text-muted-foreground" data-testid="text-farmname">
              {user?.farmName ?? "—"}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1" data-testid="text-location">
            <MapPin className="size-4" />
            {user?.location ?? ""}
          </span>
          <span className="text-muted-foreground/60">•</span>
          <span data-testid="text-date">Updated just now</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          className="rounded-xl"
          onClick={() => {
            logout();
            setLocation("/login");
          }}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 size-4" />
          Log out
        </Button>
      </div>
    </div>
  );
}

const soilSeries = [
  { day: "Mon", moisture: 24, temp: 18, ph: 6.4 },
  { day: "Tue", moisture: 28, temp: 19, ph: 6.6 },
  { day: "Wed", moisture: 26, temp: 20, ph: 6.5 },
  { day: "Thu", moisture: 30, temp: 18, ph: 6.7 },
  { day: "Fri", moisture: 33, temp: 19, ph: 6.6 },
  { day: "Sat", moisture: 29, temp: 21, ph: 6.5 },
  { day: "Sun", moisture: 31, temp: 20, ph: 6.6 },
];

const weatherSeries = [
  { hour: "06:00", temp: 17, rain: 0 },
  { hour: "09:00", temp: 20, rain: 0 },
  { hour: "12:00", temp: 26, rain: 1 },
  { hour: "15:00", temp: 28, rain: 2 },
  { hour: "18:00", temp: 23, rain: 0 },
  { hour: "21:00", temp: 19, rain: 0 },
];

const sensorRows = [
  { id: "S-114", name: "Soil Probe A", status: "Online", battery: 86, last: "2m" },
  { id: "S-203", name: "Irrigation Flow", status: "Online", battery: 72, last: "6m" },
  { id: "S-087", name: "Weather Mast", status: "Online", battery: 64, last: "10m" },
  { id: "S-331", name: "Greenhouse", status: "Attention", battery: 41, last: "1m" },
];

const cropCards = [
  {
    id: "c1",
    crop: "Maize",
    field: "North Field",
    stage: "Tasseling",
    health: 86,
    note: "Nitrogen adequate. Check for fall armyworm after rain.",
  },
  {
    id: "c2",
    crop: "Tomato",
    field: "Greenhouse 2",
    stage: "Flowering",
    health: 78,
    note: "Humidity trending high — ventilate mid-day.",
  },
  {
    id: "c3",
    crop: "Wheat",
    field: "East Plot",
    stage: "Tillering",
    health: 91,
    note: "Good vigor. Next irrigation window in 2 days.",
  },
];

function ChartFrame(props: { title: string; subtitle: string; children: React.ReactNode; testId: string }) {
  return (
    <Card className="agri-glass rounded-3xl p-5" data-testid={props.testId}>
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-medium" data-testid={`${props.testId}-title`}>
            {props.title}
          </div>
          <div className="text-xs text-muted-foreground" data-testid={`${props.testId}-subtitle`}>
            {props.subtitle}
          </div>
        </div>
      </div>
      <div className="mt-4 h-56 w-full" data-testid={`${props.testId}-chart`}>
        {props.children}
      </div>
    </Card>
  );
}

function SensorTable() {
  return (
    <Card className="agri-glass rounded-3xl p-5" data-testid="card-sensors">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-sm font-medium" data-testid="text-sensors-title">Sensors</div>
          <div className="text-xs text-muted-foreground" data-testid="text-sensors-subtitle">
            Live devices and recent check-ins
          </div>
        </div>
        <Badge variant="secondary" className="rounded-full" data-testid="badge-sensors-online">
          3 online • 1 attention
        </Badge>
      </div>

      <div className="mt-4 grid gap-3" data-testid="list-sensors">
        {sensorRows.map((s) => (
          <div
            key={s.id}
            className="flex flex-col gap-3 rounded-2xl border bg-background/40 p-4 sm:flex-row sm:items-center sm:justify-between"
            data-testid={`row-sensor-${s.id}`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="font-medium" data-testid={`text-sensor-name-${s.id}`}>
                  {s.name}
                </div>
                <Badge
                  className="rounded-full"
                  variant={s.status === "Attention" ? "destructive" : "secondary"}
                  data-testid={`status-sensor-${s.id}`}
                >
                  {s.status}
                </Badge>
              </div>
              <div className="mt-1 text-xs text-muted-foreground" data-testid={`text-sensor-meta-${s.id}`}>
                ID {s.id} • last seen {s.last} ago
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-2" data-testid={`text-sensor-battery-${s.id}`}>
                    <Battery className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{s.battery}%</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>Battery level</TooltipContent>
              </Tooltip>

              <div className="w-28" data-testid={`progress-sensor-${s.id}`}>
                <Progress value={s.battery} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CropCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-crops">
      {cropCards.map((c) => (
        <Card key={c.id} className="agri-glass rounded-3xl p-5" data-testid={`card-crop-${c.id}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Wheat className="size-4 text-primary" strokeWidth={2.2} />
                <div className="text-sm font-medium" data-testid={`text-crop-name-${c.id}`}>
                  {c.crop}
                </div>
              </div>
              <div className="text-xs text-muted-foreground" data-testid={`text-crop-field-${c.id}`}>
                {c.field} • stage: {c.stage}
              </div>
            </div>
            <Badge variant="secondary" className="rounded-full" data-testid={`badge-crop-health-${c.id}`}>
              {c.health}% health
            </Badge>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span data-testid={`text-crop-healthlabel-${c.id}`}>Health index</span>
              <span className="font-medium text-foreground" data-testid={`text-crop-healthvalue-${c.id}`}>
                {c.health}%
              </span>
            </div>
            <Progress value={c.health} />
          </div>

          <Separator className="my-4" />

          <div className="text-sm text-muted-foreground" data-testid={`text-crop-note-${c.id}`}>
            {c.note}
          </div>
        </Card>
      ))}
    </div>
  );
}

function DashboardHeaderControls(props: { field: string; setField: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="font-serif text-2xl tracking-tight" data-testid="text-dashboard-title">
          Dashboard
        </div>
        <div className="text-sm text-muted-foreground" data-testid="text-dashboard-subtitle">
          A quick scan of field conditions and risk signals.
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Select value={props.field} onValueChange={props.setField}>
          <SelectTrigger className="w-[220px] rounded-xl" data-testid="select-field">
            <SelectValue placeholder="Select field" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="north" data-testid="option-field-north">North Field</SelectItem>
            <SelectItem value="east" data-testid="option-field-east">East Plot</SelectItem>
            <SelectItem value="greenhouse" data-testid="option-field-greenhouse">Greenhouse 2</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="secondary" className="rounded-xl" data-testid="button-export">
          Export
        </Button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [field, setField] = React.useState("north");

  return (
    <div className="min-h-dvh agri-surface agri-noise" data-testid="page-dashboard">
      <div className="absolute inset-0 agri-grid opacity-[0.35]" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-8">
        <TopBar />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <DashboardHeaderControls field={field} setField={setField} />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-testid="grid-metrics">
            <MetricCard
              title="Soil moisture"
              value={field === "greenhouse" ? "41%" : "31%"}
              hint="7-day median"
              badge="Optimal"
              icon={<Droplets className="size-5 text-primary" strokeWidth={2.2} />}
              testId="card-metric-moisture"
            />
            <MetricCard
              title="Soil pH"
              value={field === "east" ? "6.7" : "6.6"}
              hint="Stable"
              badge="In range"
              icon={<Leaf className="size-5 text-primary" strokeWidth={2.2} />}
              testId="card-metric-ph"
            />
            <MetricCard
              title="Temperature"
              value={field === "north" ? "28°C" : "26°C"}
              hint="Peak today"
              badge="Low risk"
              icon={<Thermometer className="size-5 text-primary" strokeWidth={2.2} />}
              testId="card-metric-temp"
            />
            <MetricCard
              title="Rain probability"
              value={field === "east" ? "35%" : "22%"}
              hint="Next 12 hours"
              badge="Plan irrigation"
              icon={<CloudRain className="size-5 text-primary" strokeWidth={2.2} />}
              testId="card-metric-rain"
            />
          </div>

          <Tabs defaultValue="overview" className="w-full" data-testid="tabs-dashboard">
            <TabsList className="agri-glass rounded-2xl p-1" data-testid="tabslist-dashboard">
              <TabsTrigger value="overview" className="rounded-xl" data-testid="tab-overview">
                Overview
              </TabsTrigger>
              <TabsTrigger value="soil" className="rounded-xl" data-testid="tab-soil">
                Soil
              </TabsTrigger>
              <TabsTrigger value="weather" className="rounded-xl" data-testid="tab-weather">
                Weather
              </TabsTrigger>
              <TabsTrigger value="sensors" className="rounded-xl" data-testid="tab-sensors">
                Sensors
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4 space-y-4" data-testid="panel-overview">
              <CropCards />

              <div className="grid gap-4 lg:grid-cols-2">
                <ChartFrame
                  title="Soil moisture trend"
                  subtitle="Last 7 days (median across probes)"
                  testId="card-chart-soil"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={soilSeries} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                      <defs>
                        <linearGradient id="m" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.38} />
                          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                      <XAxis dataKey="day" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <RTooltip
                        contentStyle={{
                          background: "hsl(var(--card) / 0.92)",
                          border: "1px solid hsl(var(--border) / 0.6)",
                          borderRadius: 14,
                        }}
                      />
                      <Area type="monotone" dataKey="moisture" stroke="hsl(var(--primary))" fill="url(#m)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartFrame>

                <ChartFrame
                  title="Temperature & rain"
                  subtitle="Hourly forecast snapshot"
                  testId="card-chart-weather"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weatherSeries} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                      <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                      <XAxis dataKey="hour" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <RTooltip
                        contentStyle={{
                          background: "hsl(var(--card) / 0.92)",
                          border: "1px solid hsl(var(--border) / 0.6)",
                          borderRadius: 14,
                        }}
                      />
                      <Legend />
                      <Bar dataKey="temp" name="Temp (°C)" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="rain" name="Rain (mm)" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartFrame>
              </div>
            </TabsContent>

            <TabsContent value="soil" className="mt-4 space-y-4" data-testid="panel-soil">
              <div className="grid gap-4 lg:grid-cols-3">
                <MetricCard
                  title="Moisture"
                  value="31%"
                  hint="Target 25–35%"
                  badge="Within target"
                  icon={<Droplets className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-soil-moisture"
                />
                <MetricCard
                  title="pH"
                  value="6.6"
                  hint="Target 6.0–7.0"
                  badge="Balanced"
                  icon={<Leaf className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-soil-ph"
                />
                <MetricCard
                  title="EC"
                  value="1.2 dS/m"
                  hint="Salinity indicator"
                  badge="Normal"
                  icon={<Gauge className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-soil-ec"
                />
              </div>

              <ChartFrame title="Soil profile" subtitle="Moisture + temperature over a week" testId="card-chart-soilprofile">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={soilSeries} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                    <defs>
                      <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="mm" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                    <XAxis dataKey="day" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <RTooltip
                      contentStyle={{
                        background: "hsl(var(--card) / 0.92)",
                        border: "1px solid hsl(var(--border) / 0.6)",
                        borderRadius: 14,
                      }}
                    />
                    <Area type="monotone" dataKey="moisture" stroke="hsl(var(--primary))" fill="url(#mm)" />
                    <Area type="monotone" dataKey="temp" stroke="hsl(var(--chart-2))" fill="url(#t)" />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartFrame>
            </TabsContent>

            <TabsContent value="weather" className="mt-4 space-y-4" data-testid="panel-weather">
              <div className="grid gap-4 lg:grid-cols-4">
                <MetricCard
                  title="Current"
                  value="26°C"
                  hint="Feels like 27°C"
                  badge="Partly sunny"
                  icon={<Sun className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-weather-current"
                />
                <MetricCard
                  title="Wind"
                  value="8 km/h"
                  hint="Gusts 12 km/h"
                  badge="NE"
                  icon={<Gauge className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-weather-wind"
                />
                <MetricCard
                  title="Humidity"
                  value="54%"
                  hint="Comfortable"
                  badge="Stable"
                  icon={<Droplets className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-weather-humidity"
                />
                <MetricCard
                  title="Rain"
                  value="2 mm"
                  hint="Next 6 hours"
                  badge="Light showers"
                  icon={<CloudRain className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-weather-rain"
                />
              </div>

              <ChartFrame title="Forecast" subtitle="Hourly rain & temperature" testId="card-chart-forecast">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weatherSeries} margin={{ left: 6, right: 14, top: 8, bottom: 0 }}>
                    <CartesianGrid stroke="hsl(var(--border) / 0.55)" vertical={false} />
                    <XAxis dataKey="hour" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <RTooltip
                      contentStyle={{
                        background: "hsl(var(--card) / 0.92)",
                        border: "1px solid hsl(var(--border) / 0.6)",
                        borderRadius: 14,
                      }}
                    />
                    <Legend />
                    <Bar dataKey="temp" name="Temp (°C)" fill="hsl(var(--chart-2))" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="rain" name="Rain (mm)" fill="hsl(var(--chart-3))" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartFrame>
            </TabsContent>

            <TabsContent value="sensors" className="mt-4 space-y-4" data-testid="panel-sensors">
              <div className="grid gap-4 lg:grid-cols-3">
                <MetricCard
                  title="Online"
                  value="3"
                  hint="Last 15 minutes"
                  badge="Healthy"
                  icon={<Sprout className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-sensor-online"
                />
                <MetricCard
                  title="Attention"
                  value="1"
                  hint="Signal or battery"
                  badge="Check greenhouse"
                  icon={<Gauge className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-sensor-attn"
                />
                <MetricCard
                  title="Avg. battery"
                  value="66%"
                  hint="Across devices"
                  badge="OK"
                  icon={<Battery className="size-5 text-primary" strokeWidth={2.2} />}
                  testId="card-sensor-batt"
                />
              </div>

              <SensorTable />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
