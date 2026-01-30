import * as React from "react";
import { motion } from "framer-motion";
import { Bug, Camera, Plus, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useActiveField, useAppState } from "@/state/app-state";

export default function PestsPage() {
  const { toast } = useToast();
  const field = useActiveField();
  const { pestDisease, addPestDisease } = useAppState();

  const [type, setType] = React.useState<"Pest" | "Disease">("Pest");
  const [title, setTitle] = React.useState("Fall armyworm scouting");
  const [severity, setSeverity] = React.useState<"Low" | "Medium" | "High">("Medium");
  const [date, setDate] = React.useState("2026-01-30");
  const [desc, setDesc] = React.useState("Spotted leaf damage on edges; will re-check after rain.");

  const [fileName, setFileName] = React.useState<string | undefined>(undefined);

  const rows = pestDisease.filter((r) => r.fieldId === field?.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
      data-testid="page-app-pests"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between" data-testid="header-pests">
        <div className="space-y-1">
          <div className="font-serif text-3xl tracking-tight" data-testid="text-pests-title">Pests & disease</div>
          <div className="text-sm text-muted-foreground" data-testid="text-pests-subtitle">
            Log issues with severity and photos so the team can act quickly.
          </div>
        </div>
        <Badge variant="secondary" className="rounded-full" data-testid="badge-pests-count">
          {rows.length} logs
        </Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-3" data-testid="grid-pests">
        <Card className="agri-glass rounded-3xl p-5 lg:col-span-1" data-testid="card-pests-form">
          <div className="flex items-center gap-2 text-sm font-medium"><ShieldAlert className="size-4 text-primary" /> Add log</div>

          <div className="mt-4 grid gap-3">
            <div className="grid gap-1">
              <Label>Type</Label>
              <Select value={type} onValueChange={(v: any) => setType(v)}>
                <SelectTrigger className="rounded-2xl" data-testid="select-log-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pest" data-testid="option-type-pest">Pest</SelectItem>
                  <SelectItem value="Disease" data-testid="option-type-disease">Disease</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="title">Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} data-testid="input-log-title" />
            </div>

            <div className="grid gap-1">
              <Label>Severity</Label>
              <Select value={severity} onValueChange={(v: any) => setSeverity(v)}>
                <SelectTrigger className="rounded-2xl" data-testid="select-log-severity">
                  <SelectValue placeholder="Select severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low" data-testid="option-sev-low">Low</SelectItem>
                  <SelectItem value="Medium" data-testid="option-sev-medium">Medium</SelectItem>
                  <SelectItem value="High" data-testid="option-sev-high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} data-testid="input-log-date" />
            </div>

            <div className="grid gap-1">
              <Label>Description</Label>
              <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} data-testid="input-log-desc" />
            </div>

            <div className="grid gap-1">
              <Label>Photo</Label>
              <div className="rounded-2xl border bg-background/40 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid="text-photo-selected">
                    <Camera className="size-4" />
                    {fileName ? `Selected: ${fileName}` : "Upload a field photo (prototype)"}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name)}
                    data-testid="input-photo"
                  />
                </div>
              </div>
            </div>

            <Button
              className="rounded-xl"
              onClick={() => {
                if (!field?.id) return;
                if (!title.trim() || !date.trim() || !desc.trim()) {
                  toast({ title: "Missing details", description: "Please fill title, date, and description.", variant: "destructive" });
                  return;
                }
                addPestDisease({
                  fieldId: field.id,
                  date,
                  type,
                  title,
                  severity,
                  description: desc,
                  photoName: fileName,
                });
                toast({ title: "Logged", description: "Entry added to pest & disease log." });
              }}
              data-testid="button-add-log"
            >
              <Plus className="mr-2 size-4" />
              Add log
            </Button>
          </div>
        </Card>

        <Card className="agri-glass rounded-3xl p-5 lg:col-span-2" data-testid="card-pests-list">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium" data-testid="text-log-title">Recent logs</div>
              <div className="text-xs text-muted-foreground" data-testid="text-log-subtitle">Newest first.</div>
            </div>
            <Bug className="size-4 text-muted-foreground" />
          </div>

          <Separator className="my-4" />

          <div className="grid gap-3" data-testid="list-logs">
            {rows.map((r) => (
              <div key={r.id} className="rounded-2xl border bg-background/40 p-4" data-testid={`row-log-${r.id}`}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium" data-testid={`text-log-name-${r.id}`}>{r.title}</div>
                      <Badge variant={r.severity === "High" ? "destructive" : "secondary"} className="rounded-full" data-testid={`badge-log-sev-${r.id}`}>{r.severity}</Badge>
                      <Badge variant="secondary" className="rounded-full" data-testid={`badge-log-type-${r.id}`}>{r.type}</Badge>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground" data-testid={`text-log-date-${r.id}`}>{r.date}</div>
                    <div className="mt-2 text-sm text-muted-foreground" data-testid={`text-log-desc-${r.id}`}>{r.description}</div>
                    <div className="mt-2 text-xs text-muted-foreground" data-testid={`text-log-photo-${r.id}`}>{r.photoName ? `Photo: ${r.photoName}` : "No photo"}</div>
                  </div>
                </div>
              </div>
            ))}

            {rows.length === 0 ? (
              <div className="rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-no-logs">
                No logs yet.
              </div>
            ) : null}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
