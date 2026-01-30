import * as React from "react";
import { motion } from "framer-motion";
import { Plus, Sprout } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useActiveField, useAppState } from "@/state/app-state";

export default function YieldPage() {
  const { toast } = useToast();
  const field = useActiveField();
  const { yields, addYield } = useAppState();

  const [season, setSeason] = React.useState("2026 Long Rains");
  const [harvestedOn, setHarvestedOn] = React.useState("2026-03-20");
  const [yieldKg, setYieldKg] = React.useState("2450");
  const [grade, setGrade] = React.useState<"A" | "B" | "C">("B");
  const [note, setNote] = React.useState("Good grain weight.");

  const rows = yields.filter((r) => r.fieldId === field?.id);
  const avg = rows.length ? rows.reduce((s, r) => s + r.yieldKg, 0) / rows.length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-yield"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-yield">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-yield-title">Yield tracking</div>
          <div className="text-sm text-muted-foreground" data-testid="text-yield-subtitle">
            Record harvest output and compare seasons.
          </div>
        </div>
        <Badge variant="secondary" className="rounded-full" data-testid="badge-yield-avg">
          Avg {avg ? `${avg.toFixed(0)} kg` : "—"}
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-yield">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-1" data-testid="card-yield-form">
          <div className="flex items-center gap-2 text-sm font-medium"><Sprout className="size-4 text-primary" /> Add record</div>

          <div className="mt-4 grid gap-3">
            <div className="grid gap-1">
              <Label>Season</Label>
              <Input value={season} onChange={(e) => setSeason(e.target.value)} data-testid="input-yield-season" />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="harvested">Harvested on</Label>
              <Input id="harvested" type="date" value={harvestedOn} onChange={(e) => setHarvestedOn(e.target.value)} data-testid="input-yield-date" />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="yield">Yield (kg)</Label>
              <Input id="yield" value={yieldKg} onChange={(e) => setYieldKg(e.target.value)} data-testid="input-yield-kg" />
            </div>

            <div className="grid gap-1">
              <Label>Grade</Label>
              <Select value={grade} onValueChange={(v: any) => setGrade(v)}>
                <SelectTrigger className="rounded-2xl" data-testid="select-yield-grade">
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A" data-testid="option-grade-a">A</SelectItem>
                  <SelectItem value="B" data-testid="option-grade-b">B</SelectItem>
                  <SelectItem value="C" data-testid="option-grade-c">C</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1">
              <Label>Note</Label>
              <Input value={note} onChange={(e) => setNote(e.target.value)} data-testid="input-yield-note" />
            </div>

            <Button
              className="rounded-xl"
              onClick={() => {
                const y = Number(yieldKg);
                if (!field?.id) return;
                if (!season.trim() || !harvestedOn.trim() || !y) {
                  toast({ title: "Missing details", description: "Please fill season, date, and yield.", variant: "destructive" });
                  return;
                }
                addYield({ fieldId: field.id, season, harvestedOn, yieldKg: y, grade, note });
                toast({ title: "Saved", description: "Yield record added." });
              }}
              data-testid="button-add-yield"
            >
              <Plus className="mr-2 size-4" />
              Add record
            </Button>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-yield-list">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-yield-list-title">Yield records</div>
              <div className="text-xs text-muted-foreground" data-testid="text-yield-list-subtitle">Most recent first.</div>
            </div>
            <Badge variant="secondary" className="rounded-full" data-testid="badge-yield-count">{rows.length} records</Badge>
          </div>

          <Separator className="my-4" />

          <div className="grid gap-3" data-testid="list-yield">
            {rows.map((r) => (
              <div key={r.id} className="rounded-2xl border bg-background/40 p-4" data-testid={`row-yield-${r.id}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="text-sm font-medium" data-testid={`text-yield-season-${r.id}`}>{r.season}</div>
                    <div className="mt-1 text-xs text-muted-foreground" data-testid={`text-yield-date-${r.id}`}>{r.harvestedOn}</div>
                    <div className="mt-2 text-sm text-muted-foreground" data-testid={`text-yield-note-${r.id}`}>{r.note ?? "—"}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="rounded-full" data-testid={`badge-yield-kg-${r.id}`}>{r.yieldKg.toLocaleString()} kg</Badge>
                    <Badge variant="secondary" className="rounded-full" data-testid={`badge-yield-grade-${r.id}`}>Grade {r.grade ?? "—"}</Badge>
                  </div>
                </div>
              </div>
            ))}

            {rows.length === 0 ? (
              <div className="rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-no-yield">
                No yield records yet.
              </div>
            ) : null}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
