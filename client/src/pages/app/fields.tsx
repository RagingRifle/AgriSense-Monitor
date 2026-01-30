import * as React from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, Plus, Tractor } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAppState, useCropById } from "@/state/app-state";

export default function FieldsPage() {
  const { farms, fields, activeFarmId, setActiveFarm, setActiveField } = useAppState();
  const { toast } = useToast();

  const [farmQuery, setFarmQuery] = React.useState("");

  const farmList = farms.filter((f) => f.name.toLowerCase().includes(farmQuery.toLowerCase()));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-fields"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-fields">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-fields-title">Farms & fields</div>
          <div className="text-sm text-muted-foreground" data-testid="text-fields-subtitle">
            Switch context, view field details, and (in a full app) add new plots.
          </div>
        </div>
        <Button
          className="rounded-xl"
          onClick={() => toast({ title: "Prototype", description: "Adding farms/fields would be enabled in the full app." })}
          data-testid="button-add-farm"
        >
          <Plus className="mr-2 size-4" />
          Add farm
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-fields">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-1" data-testid="card-farms">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-farms-title">Farms</div>
              <div className="text-xs text-muted-foreground" data-testid="text-farms-subtitle">Choose a farm to see its fields.</div>
            </div>
            <Building2 className="size-4 text-muted-foreground" />
          </div>

          <div className="mt-4 grid gap-2">
            <Label htmlFor="farmSearch">Search</Label>
            <Input id="farmSearch" value={farmQuery} onChange={(e) => setFarmQuery(e.target.value)} data-testid="input-farm-search" />
          </div>

          <div className="mt-4 grid gap-2" data-testid="list-farms">
            {farmList.map((f) => (
              <button
                key={f.id}
                className={
                  "w-full rounded-2xl border bg-background/40 p-4 text-left transition hover:bg-background/55 " +
                  (f.id === activeFarmId ? "ring-2 ring-primary/25" : "")
                }
                onClick={() => setActiveFarm(f.id)}
                data-testid={`row-farm-${f.id}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium" data-testid={`text-farm-name-${f.id}`}>{f.name}</div>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground" data-testid={`text-farm-loc-${f.id}`}>
                      <MapPin className="size-3.5" />
                      {f.location}
                    </div>
                  </div>
                  <Badge variant="secondary" className="rounded-full" data-testid={`badge-farm-count-${f.id}`}>
                    {fields.filter((p) => p.farmId === f.id).length} fields
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-fields">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-fieldslist-title">Fields</div>
              <div className="text-xs text-muted-foreground" data-testid="text-fieldslist-subtitle">Area, crop, irrigation method.</div>
            </div>
            <Tractor className="size-4 text-muted-foreground" />
          </div>

          <Separator className="my-4" />

          <div className="grid gap-3" data-testid="list-fields">
            {fields
              .filter((p) => p.farmId === activeFarmId)
              .map((p) => {
                return (
                  <FieldRow
                    key={p.id}
                    id={p.id}
                    name={p.name}
                    areaHa={p.areaHa}
                    soilType={p.soilType}
                    irrigationType={p.irrigationType}
                    cropId={p.cropId}
                    onSelect={() => setActiveField(p.id)}
                  />
                );
              })}
          </div>

          <div className="mt-4 rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-fields-note">
            In this prototype, farms/fields are sample data. The UX is ready for real farmer inputs.
          </div>
        </Card>
      </div>
    </motion.div>
  );
}

function FieldRow(props: {
  id: string;
  name: string;
  areaHa: number;
  soilType: string;
  irrigationType: string;
  cropId: string;
  onSelect: () => void;
}) {
  const crop = useCropById(props.cropId);

  return (
    <button
      className="w-full rounded-2xl border bg-background/40 p-4 text-left transition hover:bg-background/55"
      onClick={props.onSelect}
      data-testid={`row-field-${props.id}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="text-sm font-medium" data-testid={`text-field-name-${props.id}`}>{props.name}</div>
          <div className="mt-1 text-xs text-muted-foreground" data-testid={`text-field-meta-${props.id}`}>
            {props.areaHa} ha  {props.soilType}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="rounded-full" data-testid={`badge-field-crop-${props.id}`}>{crop?.name ?? "Crop"}</Badge>
          <Badge variant="secondary" className="rounded-full" data-testid={`badge-field-irrig-${props.id}`}>{props.irrigationType}</Badge>
        </div>
      </div>
    </button>
  );
}
