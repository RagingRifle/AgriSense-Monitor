import * as React from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Leaf, Lock, Mail, Sprout, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/state/auth";

function BrandMark() {
  return (
    <div className="flex items-center gap-3" data-testid="brand-agrisense">
      <div
        className="grid size-10 place-items-center rounded-xl bg-primary/12 ring-1 ring-primary/20"
        aria-hidden="true"
      >
        <Sprout className="size-5 text-primary" strokeWidth={2.2} />
      </div>
      <div className="leading-tight">
        <div className="font-serif text-lg tracking-tight">AgriSense</div>
        <div className="text-xs text-muted-foreground">Farm monitoring suite</div>
      </div>
    </div>
  );
}

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { login } = useAuth();

  const [email, setEmail] = React.useState("farmer@agrisense.app");
  const [password, setPassword] = React.useState("demo");
  const [loading, setLoading] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      setLocation("/dashboard");
      toast({ title: "Welcome back", description: "Your farm overview is ready." });
    } catch (err) {
      toast({
        title: "Sign in failed",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh agri-surface agri-noise" data-testid="page-login">
      <div className="absolute inset-0 agri-grid opacity-[0.55]" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-6xl items-center px-4 py-10">
        <div className="grid w-full grid-cols-1 items-stretch gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-6">
              <BrandMark />

              <div className="space-y-3">
                <h1
                  className="font-serif text-4xl tracking-tight sm:text-5xl"
                  data-testid="text-login-title"
                >
                  Know your fields.
                  <span className="text-primary"> Decide with confidence.</span>
                </h1>
                <p className="max-w-prose text-base text-muted-foreground" data-testid="text-login-subtitle">
                  Crop performance, soil conditions, local weather, and sensor readings—unified into one clean
                  dashboard.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-md">
                <div className="agri-glass rounded-2xl p-4" data-testid="card-feature-crops">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Wheat className="size-4 text-primary" strokeWidth={2.2} />
                    Crops
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">Track stages, yield, and tasks.</div>
                </div>
                <div className="agri-glass rounded-2xl p-4" data-testid="card-feature-soil">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Leaf className="size-4 text-primary" strokeWidth={2.2} />
                    Soil
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">Moisture, pH, nutrients, EC.</div>
                </div>
                <div className="agri-glass rounded-2xl p-4" data-testid="card-feature-weather">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <div
                      className="grid size-4 place-items-center rounded-md bg-primary/12 ring-1 ring-primary/20"
                      aria-hidden="true"
                    >
                      <span className="block size-1.5 rounded-full bg-primary" />
                    </div>
                    Weather
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">Forecast and rain alerts.</div>
                </div>
                <div className="agri-glass rounded-2xl p-4" data-testid="card-feature-sensors">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <div className="grid size-4 place-items-center rounded-md bg-primary/12 ring-1 ring-primary/20">
                      <span className="block size-1.5 rounded-full bg-primary" />
                    </div>
                    Sensors
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">Live readings, battery, status.</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-muted-foreground" data-testid="text-login-footnote">
              <Lock className="size-4" />
              Demo sign-in in this prototype. No data is stored.
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center"
          >
            <Card className="w-full agri-glass rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-serif text-2xl" data-testid="text-signin-title">Sign in</div>
                  <div className="text-sm text-muted-foreground" data-testid="text-signin-subtitle">
                    Use the demo credentials to explore the dashboard.
                  </div>
                </div>
                <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                  <Sprout className="size-5 text-primary" strokeWidth={2.2} />
                </div>
              </div>

              <form onSubmit={onSubmit} className="mt-6 space-y-4" data-testid="form-login">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-9"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-9"
                      data-testid="input-password"
                    />
                  </div>
                </div>

                <div className="grid gap-3 pt-2">
                  <Button type="submit" disabled={loading} className="h-11 rounded-xl" data-testid="button-submit">
                    {loading ? "Signing in…" : "Sign in to AgriSense"}
                  </Button>

                  <div className="agri-glass rounded-2xl p-3 text-xs text-muted-foreground" data-testid="text-demo-note">
                    Tip: this is a UI prototype—login just unlocks the dashboard.
                  </div>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
