import * as React from "react";
import { motion } from "framer-motion";
import { Droplets, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useActiveField, useAppState } from "@/state/app-state";

export default function IrrigationPage() {
  const { toast } = useToast();
  const field = useActiveField();
  const { irrigation, addIrrigation } = useAppState();

  const [date, setDate] = React.useState("2026-01-30");
  const [method, setMethod] = React.useState<"Manual" | "Drip" | "Sprinkler" | "Flood">("Manual");
  const [liters, setLiters] = React.useState("650");
  const [durationMin, setDurationMin] = React.useState("45");
  const [note, setNote] = React.useState("Evening top-up");

  const rows = irrigation.filter((r) => r.fieldId === field?.id);

  const totalLiters30 = rows.reduce((s, r) => s + r.liters, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-irrigation"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-irrigation">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-irrigation-title">Irrigation</div>
          <div className="text-sm text-muted-foreground" data-testid="text-irrigation-subtitle">
            Log watering and track usage per field.
          </div>
        </div>
        <Badge variant="secondary" className="rounded-full" data-testid="badge-irrig-total">
          {totalLiters30.toLocaleString()} L logged
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-irrigation">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-1" data-testid="card-irrigation-form">
          <div className="flex items-center gap-2 text-sm font-medium"><Droplets className="size-4 text-primary" /> Add irrigation</div>
          <div className="mt-4 grid gap-3">
            <div className="grid gap-1">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} data-testid="input-irrig-date" />
            </div>

            <div className="grid gap-1">
              <Label>Method</Label>
              <Select value={method} onValueChange={(v: any) => setMethod(v)}>
                <SelectTrigger className="rounded-2xl" data-testid="select-irrig-method">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Manual" data-testid="option-method-manual">Manual</SelectItem>
                  <SelectItem value="Drip" data-testid="option-method-drip">Drip</SelectItem>
                  <SelectItem value="Sprinkler" data-testid="option-method-sprinkler">Sprinkler</SelectItem>
                  <SelectItem value="Flood" data-testid="option-method-flood">Flood</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="liters">Liters</Label>
              <Input id="liters" value={liters} onChange={(e) => setLiters(e.target.value)} data-testid="input-irrig-liters" />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="duration">Duration (min)</Label>
              <Input id="duration" value={durationMin} onChange={(e) => setDurationMin(e.target.value)} data-testid="input-irrig-duration" />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="note">Note</Label>
              <Input id="note" value={note} onChange={(e) => setNote(e.target.value)} data-testid="input-irrig-note" />
            </div>

            <Button
              className="rounded-xl"
              onClick={() => {
                const l = Number(liters);
                const d = Number(durationMin);
                if (!field?.id) return;
                if (!date || !l || !d) {
                  toast({ title: "Missing details", description: "Please fill date, liters, and duration.", variant: "destructive" });
                  return;
                }
                addIrrigation({ fieldId: field.id, date, method, liters: l, durationMin: d, note });
                toast({ title: "Logged", description: "Irrigation entry added." });
              }}
              data-testid="button-add-irrigation"
            >
              <Plus className="mr-2 size-4" />
              Add entry
            </Button>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-irrigation-list">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-irrig-list-title">Recent irrigation</div>
              <div className="text-xs text-muted-foreground" data-testid="text-irrig-list-subtitle">Most recent first.</div>
            </div>
            <Badge variant="secondary" className="rounded-full" data-testid="badge-count">{rows.length} entries</Badge>
          </div>

          <Separator className="my-4" />

          <div className="grid gap-3" data-testid="list-irrig">
            {rows.map((r) => (
              <div key={r.id} className="rounded-2xl border bg-background/40 p-4" data-testid={`row-irrig-${r.id}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-sm font-medium" data-testid={`text-irrig-date-${r.id}`}>{r.date}</div>
                    <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-irrig-note-${r.id}`}>{r.note ?? "—"}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="rounded-full" data-testid={`badge-irrig-method-${r.id}`}>{r.method}</Badge>
                    <Badge variant="secondary" className="rounded-full" data-testid={`badge-irrig-liters-${r.id}`}>{r.liters.toLocaleString()} L</Badge>
                    <Badge variant="secondary" className="rounded-full" data-testid={`badge-irrig-duration-${r.id}`}>{r.durationMin} min</Badge>
                  </div>
                </div>
              </div>
            ))}

            {rows.length === 0 ? (
              <div className="rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-no-irrig">
                No irrigation entries yet.
              </div>
            ) : null}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
