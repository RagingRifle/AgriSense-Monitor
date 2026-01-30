import * as React from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Building2, Check, Leaf, MapPin, Sprout, Tractor, Wheat } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function StepPill(props: { idx: number; active: boolean; label: string; testId: string }) {
  return (
    <div
      className={
        "flex items-center gap-2 rounded-full border bg-background/45 px-3 py-1 text-xs " +
        (props.active ? "text-foreground" : "text-muted-foreground")
      }
      data-testid={props.testId}
    >
      <span className={"grid size-5 place-items-center rounded-full " + (props.active ? "bg-primary/15" : "bg-muted")}
        aria-hidden="true"
      >
        {props.idx}
      </span>
      {props.label}
    </div>
  );
}

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [step, setStep] = React.useState(1);

  const [farmName, setFarmName] = React.useState("Green Valley Farm");
  const [locationName, setLocationName] = React.useState("Nakuru County");
  const [fieldName, setFieldName] = React.useState("North Field");
  const [crop, setCrop] = React.useState("Maize");

  const pct = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <div className="min-h-dvh agri-surface agri-noise" data-testid="page-onboarding">
      <div className="absolute inset-0 agri-grid opacity-[0.35]" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-4xl px-4 py-10">
        <div className="flex items-center gap-3" data-testid="brand-onboarding">
          <div className="grid size-10 place-items-center rounded-xl bg-primary/12 ring-1 ring-primary/20">
            <Sprout className="size-5 text-primary" strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <div className="font-serif text-lg tracking-tight">AgriSense</div>
            <div className="text-xs text-muted-foreground">Onboarding</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          <Card className="agri-glass rounded-3xl p-6 sm:p-8" data-testid="card-onboarding">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <div className="font-serif text-2xl" data-testid="text-onboarding-title">Set up your first farm</div>
                <div className="text-sm text-muted-foreground" data-testid="text-onboarding-subtitle">
                  This demo uses sample data, but this flow shows how farmers would start.
                </div>
              </div>
              <div className="w-full sm:w-[220px]" data-testid="progress-onboarding">
                <div className="mb-2 text-xs text-muted-foreground">Progress</div>
                <Progress value={pct} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2" data-testid="steps-onboarding">
              <StepPill idx={1} active={step === 1} label="Farm" testId="pill-step-farm" />
              <StepPill idx={2} active={step === 2} label="Field" testId="pill-step-field" />
              <StepPill idx={3} active={step === 3} label="Finish" testId="pill-step-finish" />
            </div>

            <div className="mt-6 grid gap-4">
              {step === 1 ? (
                <div className="grid gap-4" data-testid="panel-step-1">
                  <div className="grid gap-2">
                    <Label htmlFor="farmName">Farm name</Label>
                    <div className="relative">
                      <Building2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="farmName" value={farmName} onChange={(e) => setFarmName(e.target.value)} className="pl-9" data-testid="input-farm-name" />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="location" value={locationName} onChange={(e) => setLocationName(e.target.value)} className="pl-9" data-testid="input-farm-location" />
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-step-1-tip">
                    Tip: In a full app, location improves weather accuracy and alerts.
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid gap-4" data-testid="panel-step-2">
                  <div className="grid gap-2">
                    <Label htmlFor="field">First field name</Label>
                    <div className="relative">
                      <Tractor className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input id="field" value={fieldName} onChange={(e) => setFieldName(e.target.value)} className="pl-9" data-testid="input-field-name" />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label>Crop</Label>
                    <Select value={crop} onValueChange={setCrop}>
                      <SelectTrigger className="rounded-2xl" data-testid="select-crop">
                        <SelectValue placeholder="Choose crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Maize" data-testid="option-crop-maize">Maize</SelectItem>
                        <SelectItem value="Tomato" data-testid="option-crop-tomato">Tomato</SelectItem>
                        <SelectItem value="Wheat" data-testid="option-crop-wheat">Wheat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="rounded-2xl border bg-background/40 p-4 text-sm text-muted-foreground" data-testid="text-step-2-tip">
                    Well set initial targets and reminders based on the crop and stage.
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid gap-4" data-testid="panel-step-3">
                  <div className="agri-glass rounded-3xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                        <Check className="size-5 text-primary" strokeWidth={2.2} />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-medium" data-testid="text-summary-title">Youre ready</div>
                        <div className="text-sm text-muted-foreground" data-testid="text-summary-desc">
                          Farm <span className="font-medium text-foreground">{farmName}</span> in <span className="font-medium text-foreground">{locationName}</span>,
                          field <span className="font-medium text-foreground">{fieldName}</span>, crop <span className="font-medium text-foreground">{crop}</span>.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3" data-testid="grid-onboarding-highlights">
                    <Card className="agri-glass rounded-3xl p-5">
                      <div className="flex items-center gap-2 text-sm font-medium"><Wheat className="size-4 text-primary" /> Crop stages</div>
                      <div className="mt-1 text-sm text-muted-foreground">Calendar-driven tasks.</div>
                    </Card>
                    <Card className="agri-glass rounded-3xl p-5">
                      <div className="flex items-center gap-2 text-sm font-medium"><Leaf className="size-4 text-primary" /> Pest log</div>
                      <div className="mt-1 text-sm text-muted-foreground">Attach photos and severity.</div>
                    </Card>
                    <Card className="agri-glass rounded-3xl p-5">
                      <div className="flex items-center gap-2 text-sm font-medium"><Sprout className="size-4 text-primary" /> Alerts</div>
                      <div className="mt-1 text-sm text-muted-foreground">Reminders and warnings.</div>
                    </Card>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-6 flex items-center justify-between" data-testid="actions-onboarding">
              <Button
                variant="secondary"
                className="rounded-xl"
                onClick={() => setLocation("/")}
                data-testid="button-back-home"
              >
                Back
              </Button>

              <div className="flex items-center gap-2">
                {step > 1 ? (
                  <Button variant="secondary" className="rounded-xl" onClick={() => setStep((s) => Math.max(1, s - 1))} data-testid="button-prev">
                    Previous
                  </Button>
                ) : null}

                {step < 3 ? (
                  <Button className="rounded-xl" onClick={() => setStep((s) => Math.min(3, s + 1))} data-testid="button-next">
                    Next
                  </Button>
                ) : (
                  <Button className="rounded-xl" onClick={() => setLocation("/login")} data-testid="button-finish">
                    Continue to sign in
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
