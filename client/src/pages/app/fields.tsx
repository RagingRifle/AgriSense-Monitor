import * as React from "react";
import { motion } from "framer-motion";
import { Building2, Edit2, MapPin, Plus, Tractor } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAppState, useCropById } from "@/state/app-state";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function FieldsPage() {
  const { farms, fields, activeFarmId, setActiveFarm, setActiveField, addFarm, updateFarm, updateField } = useAppState();
  const { toast } = useToast();

  const [farmQuery, setFarmQuery] = React.useState("");
  const [newFarmName, setNewFarmName] = React.useState("");
  const [newFarmLoc, setNewFarmLoc] = React.useState("");
  const [isAdding, setIsAdding] = React.useState(false);

  // Editing state
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState("");
  const [editType, setEditType] = React.useState<"farm" | "field" | null>(null);

  const farmList = farms.filter((f) => f.name.toLowerCase().includes(farmQuery.toLowerCase()));

  const handleAddFarm = () => {
    if (!newFarmName || !newFarmLoc) return;
    addFarm({ name: newFarmName, location: newFarmLoc });
    setNewFarmName("");
    setNewFarmLoc("");
    setIsAdding(false);
    toast({ title: "Farm added", description: `${newFarmName} has been created.` });
  };

  const startEdit = (id: string, name: string, type: "farm" | "field") => {
    setEditingId(id);
    setEditName(name);
    setEditType(type);
  };

  const handleSaveEdit = () => {
    if (!editingId || !editName || !editType) return;
    if (editType === "farm") {
      updateFarm(editingId, { name: editName });
    } else {
      updateField(editingId, { name: editName });
    }
    setEditingId(null);
    setEditName("");
    setEditType(null);
    toast({ title: "Updated", description: "Name has been updated successfully." });
  };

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
            Manage your agricultural estate across different locations.
          </div>
        </div>
        
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="rounded-xl" data-testid="button-add-farm-trigger">
              <Plus className="mr-2 size-4" />
              Add farm
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl agri-glass">
            <DialogHeader>
              <DialogTitle>Add New Farm</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Farm Name</Label>
                <Input id="name" value={newFarmName} onChange={(e) => setNewFarmName(e.target.value)} placeholder="e.g. Riverfront Estate" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={newFarmLoc} onChange={(e) => setNewFarmLoc(e.target.value)} placeholder="e.g. Pune, Maharashtra" />
              </div>
              <Button onClick={handleAddFarm} className="rounded-xl mt-2">Create Farm</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-fields">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-1" data-testid="card-farms">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-farms-title">Your Farms</div>
              <div className="text-xs text-muted-foreground" data-testid="text-farms-subtitle">Switch to view specific fields.</div>
            </div>
            <Building2 className="size-4 text-muted-foreground" />
          </div>

          <div className="mt-4 grid gap-2">
            <Label htmlFor="farmSearch">Search</Label>
            <Input id="farmSearch" value={farmQuery} onChange={(e) => setFarmQuery(e.target.value)} data-testid="input-farm-search" placeholder="Filter by name..." />
          </div>

          <div className="mt-4 grid gap-2" data-testid="list-farms">
            {farmList.map((f) => (
              <div
                key={f.id}
                className={
                  "relative group w-full rounded-2xl border bg-background/40 p-4 text-left transition hover:bg-background/55 " +
                  (f.id === activeFarmId ? "ring-2 ring-primary/25 border-primary/20" : "border-border/50")
                }
              >
                <button
                  className="w-full h-full text-left pr-8"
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
                      {fields.filter((p) => p.farmId === f.id).length}
                    </Badge>
                  </div>
                </button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-2 size-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    startEdit(f.id, f.name, "farm");
                  }}
                  data-testid={`button-edit-farm-${f.id}`}
                >
                  <Edit2 className="size-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-fields">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-fieldslist-title">Active Fields</div>
              <div className="text-xs text-muted-foreground" data-testid="text-fieldslist-subtitle">Details for {farms.find(f => f.id === activeFarmId)?.name}.</div>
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
                    onEdit={() => startEdit(p.id, p.name, "field")}
                  />
                );
              })}
            {fields.filter((p) => p.farmId === activeFarmId).length === 0 && (
              <div className="text-center py-10 text-sm text-muted-foreground border-2 border-dashed rounded-3xl">
                No fields added to this farm yet.
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Edit Dialog */}
      <Dialog open={editingId !== null} onOpenChange={(open) => !open && setEditingId(null)}>
        <DialogContent className="rounded-3xl agri-glass">
          <DialogHeader>
            <DialogTitle>Rename {editType === "farm" ? "Farm" : "Field"}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="editName">New Name</Label>
              <Input
                id="editName"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && handleSaveEdit()}
              />
            </div>
            <Button onClick={handleSaveEdit} className="rounded-xl mt-2">Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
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
  onEdit: () => void;
}) {
  const crop = useCropById(props.cropId);

  return (
    <div className="relative group w-full rounded-2xl border bg-background/40 p-4 text-left transition hover:bg-background/55 border-border/50">
      <button
        className="w-full text-left pr-10"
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
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-2 size-8 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
          e.stopPropagation();
          props.onEdit();
        }}
        data-testid={`button-edit-field-${props.id}`}
      >
        <Edit2 className="size-4" />
      </Button>
    </div>
  );
}
