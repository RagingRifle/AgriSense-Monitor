import * as React from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Plus, Wheat } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useActiveField, useCropById } from "@/state/app-state";

function daysBetween(a: Date, b: Date) {
  const ms = b.getTime() - a.getTime();
  return Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
}

function stageProgress(stageStart: string, stageEnd: string) {
  const s = new Date(stageStart);
  const e = new Date(stageEnd);
  const now = new Date();
  const total = Math.max(1, daysBetween(s, e));
  const done = Math.min(total, daysBetween(s, now));
  return Math.round((done / total) * 100);
}

export default function CropsPage() {
  const field = useActiveField();
  const crop = useCropById(field?.cropId ?? "");
  const { toast } = useToast();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-crops"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-crops">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-crops-title">Crop profile</div>
          <div className="text-sm text-muted-foreground" data-testid="text-crops-subtitle">
            Growth stage timeline and season calendar.
          </div>
        </div>
        <Button
          className="rounded-xl"
          onClick={() => toast({ title: "Prototype", description: "Editing crop stages would be enabled in the full app." })}
          data-testid="button-edit-crop"
        >
          <Plus className="mr-2 size-4" />
          Add task
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-crops">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-crop-details">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Wheat className="size-4 text-primary" strokeWidth={2.2} />
                <div className="text-sm font-medium" data-testid="text-crop-name">{crop?.name ?? "Crop"}</div>
              </div>
              <div className="text-xs text-muted-foreground" data-testid="text-crop-variety">
                Variety: {crop?.variety ?? "—"}
              </div>
            </div>
            <Badge variant="secondary" className="rounded-full" data-testid="badge-stage">
              {crop?.stages?.[2]?.name ?? "Stage"}
            </Badge>
          </div>

          <Separator className="my-4" />

          <div className="grid gap-3" data-testid="list-stages">
            {(crop?.stages ?? []).map((s) => (
              <div key={s.id} className="rounded-2xl border bg-background/40 p-4" data-testid={`row-stage-${s.id}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="text-sm font-medium" data-testid={`text-stage-name-${s.id}`}>{s.name}</div>
                    <div className="mt-1 inline-flex items-center gap-2 text-xs text-muted-foreground" data-testid={`text-stage-dates-${s.id}`}>
                      <CalendarDays className="size-3.5" /> {s.start}  {s.end}
                    </div>
                  </div>
                  <Badge variant="secondary" className="rounded-full" data-testid={`badge-stage-progress-${s.id}`}>
                    {stageProgress(s.start, s.end)}%
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-crop-notes">
            {crop?.notes ?? ""}
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5" data-testid="card-calendar">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Clock className="size-4 text-primary" /> Calendar
          </div>
          <div className="mt-3 grid gap-3" data-testid="list-calendar">
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="task-1">
              <div className="text-sm font-medium">Scout after rain</div>
              <div className="mt-1 text-sm text-muted-foreground">Tomorrow  20 minutes</div>
            </div>
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="task-2">
              <div className="text-sm font-medium">Irrigation check</div>
              <div className="mt-1 text-sm text-muted-foreground">Fri  soil moisture target</div>
            </div>
            <div className="rounded-2xl border bg-background/40 p-4" data-testid="task-3">
              <div className="text-sm font-medium">Top-dress nitrogen</div>
              <div className="mt-1 text-sm text-muted-foreground">Next week  1 bag/acre</div>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
