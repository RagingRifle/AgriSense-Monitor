import * as React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, CloudRain, Flame, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useActiveField, useAppState } from "@/state/app-state";
import { demo } from "@/state/demo-data";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RTooltip,
  XAxis,
  YAxis,
} from "recharts";

function riskFromWeather(sumRain: number, peakTemp: number) {
  const rainRisk = sumRain >= 5 ? "High" : sumRain >= 2 ? "Medium" : "Low";
  const heatRisk = peakTemp >= 32 ? "High" : peakTemp >= 29 ? "Medium" : "Low";
  return { rainRisk, heatRisk };
}

export default function WeatherPage() {
  const field = useActiveField();
  const { notifications, markNotificationRead } = useAppState();
  const { toast } = useToast();

  const weather = demo.weatherByField[field?.id ?? "p1"] ?? demo.weatherByField.p1;
  const sumRain = weather.reduce((s, p) => s + p.rainMm, 0);
  const peakTemp = Math.max(...weather.map((p) => p.tempC));
  const peakWind = Math.max(...weather.map((p) => p.windKph));

  const { rainRisk, heatRisk } = riskFromWeather(sumRain, peakTemp);

  const alerts = notifications.filter((n) => !n.read && (n.related?.fieldId ? n.related.fieldId === field?.id : true));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-weather"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-weather">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-weather-title">Weather intelligence</div>
          <div className="text-sm text-muted-foreground" data-testid="text-weather-subtitle">
            Practical alerts for spray windows, heat stress, and rain timing.
          </div>
        </div>
        <Button
          variant="secondary"
          className="rounded-xl"
          onClick={() => toast({ title: "Saved", description: "Weather alerts are enabled for this field in the prototype." })}
          data-testid="button-enable-alerts"
        >
          Enable alerts
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" data-testid="grid-weather-metrics">
        <Card className="agri-glass rounded-3xl p-5" data-testid="card-weather-rain">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-muted-foreground">Rain next 12h</div>
              <div className="mt-1 font-serif text-2xl">{sumRain.toFixed(0)} mm</div>
              <div className="mt-1 text-xs text-muted-foreground">Risk: {rainRisk}</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <CloudRain className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>
          <div className="mt-4">
            <Badge className="rounded-full" variant="secondary" data-testid="badge-rain-window">
              {sumRain >= 2 ? "Delay foliar spray" : "Good spray window"}
            </Badge>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-weather-heat">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-muted-foreground">Peak temperature</div>
              <div className="mt-1 font-serif text-2xl">{peakTemp}°C</div>
              <div className="mt-1 text-xs text-muted-foreground">Risk: {heatRisk}</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Flame className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>
          <div className="mt-4">
            <Badge className="rounded-full" variant="secondary" data-testid="badge-heat">
              {peakTemp >= 29 ? "Irrigate earlier" : "Low heat stress"}
            </Badge>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-weather-wind">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-muted-foreground">Peak wind</div>
              <div className="mt-1 font-serif text-2xl">{peakWind} km/h</div>
              <div className="mt-1 text-xs text-muted-foreground">Spray drift risk</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Wind className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>
          <div className="mt-4">
            <Badge className="rounded-full" variant="secondary" data-testid="badge-wind">Keep nozzles low</Badge>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-weather-alerts">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-medium text-muted-foreground">Active alerts</div>
              <div className="mt-1 font-serif text-2xl">{alerts.length}</div>
              <div className="mt-1 text-xs text-muted-foreground">Unread warnings</div>
            </div>
            <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <AlertTriangle className="size-5 text-primary" strokeWidth={2.2} />
            </div>
          </div>
          <div className="mt-4">
            <Button
              variant="secondary"
              className="w-full rounded-xl"
              onClick={() => {
                alerts.forEach((a) => markNotificationRead(a.id));
                toast({ title: "Cleared", description: "Alerts marked as read." });
              }}
              data-testid="button-clear-alerts"
            >
              Mark all as read
            </Button>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-weather">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-weather-chart">
          <div className="space-y-1">
            <div className="text-sm font-medium" data-testid="text-weatherchart-title">Hourly snapshot</div>
            <div className="text-xs text-muted-foreground" data-testid="text-weatherchart-subtitle">Temperature & rain.</div>
          </div>
          <div className="mt-4 h-64" data-testid="chart-weather">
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
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-weather-alertlist">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-alerts-title">Alerts</div>
              <div className="text-xs text-muted-foreground" data-testid="text-alerts-subtitle">Reminders & warnings.</div>
            </div>
            <Badge variant="secondary" className="rounded-full" data-testid="badge-alerts">{alerts.length} unread</Badge>
          </div>
          <Separator className="my-4" />
          <div className="grid gap-3" data-testid="list-alerts">
            {alerts.length ? (
              alerts.map((a) => (
                <button
                  key={a.id}
                  className="rounded-2xl border bg-background/40 p-4 text-left transition hover:bg-background/55"
                  onClick={() => markNotificationRead(a.id)}
                  data-testid={`row-alert-${a.id}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-medium" data-testid={`text-alert-title-${a.id}`}>{a.title}</div>
                      <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-alert-desc-${a.id}`}>{a.description}</div>
                    </div>
                    <Badge
                      variant={a.level === "critical" ? "destructive" : "secondary"}
                      className="rounded-full"
                      data-testid={`badge-alert-level-${a.id}`}
                    >
                      {a.level}
                    </Badge>
                  </div>
                </button>
              ))
            ) : (
              <div className="rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-no-alerts">
                No unread alerts right now.
              </div>
            )}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
