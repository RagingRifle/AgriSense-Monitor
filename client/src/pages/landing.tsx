import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Droplets, Leaf, LineChart, Radar, ShieldCheck, Sprout, ThermometerSun, Wheat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroBg from "@/assets/images/agrisense-hero-bg.png";
import illus from "@/assets/images/agrisense-illustration.png";

function Feature(props: { icon: React.ReactNode; title: string; desc: string; testId: string }) {
  return (
    <Card className="agri-glass rounded-3xl p-5" data-testid={props.testId}>
      <div className="flex items-start gap-4">
        <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
          {props.icon}
        </div>
        <div className="space-y-1">
          <div className="text-sm font-medium" data-testid={`${props.testId}-title`}>{props.title}</div>
          <div className="text-sm text-muted-foreground" data-testid={`${props.testId}-desc`}>{props.desc}</div>
        </div>
      </div>
    </Card>
  );
}

export default function Landing() {
  return (
    <div className="min-h-dvh agri-surface agri-noise" data-testid="page-landing">
      <div className="absolute inset-0 agri-grid opacity-[0.35]" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between" data-testid="nav-landing">
          <div className="flex items-center gap-3" data-testid="brand-landing">
            <div className="grid size-10 place-items-center rounded-xl bg-primary/12 ring-1 ring-primary/20">
              <Sprout className="size-5 text-primary" strokeWidth={2.2} />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-lg tracking-tight">AgriSense</div>
              <div className="text-xs text-muted-foreground">Field intelligence for farmers</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/login" data-testid="link-login">
              <Button variant="secondary" className="rounded-xl" data-testid="button-login">
                Sign in
              </Button>
            </Link>
            <Link href="/onboarding" data-testid="link-onboarding">
              <Button className="rounded-xl" data-testid="button-get-started">
                Get started
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/50 px-3 py-1 text-xs text-muted-foreground" data-testid="badge-landing">
              <ShieldCheck className="size-3.5" />
              Prototype MVP for first review
            </div>

            <h1 className="font-serif text-4xl tracking-tight sm:text-5xl" data-testid="text-landing-title">
              Your farms, fields, and sensors
              <span className="text-primary"> One dashboard</span>.
            </h1>

            <p className="max-w-prose text-base text-muted-foreground" data-testid="text-landing-subtitle">
              AgriSense helps farmers stay ahead of irrigation needs, weather windows, and crop risks with a clean monitoring
              experience and practical alerts.
            </p>

            <div className="flex flex-wrap items-center gap-2" data-testid="cta-landing">
              <Link href="/onboarding" data-testid="link-cta-onboarding">
                <Button className="h-11 rounded-xl" data-testid="button-cta-start">
                  Start the demo
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
              <Link href="/login" data-testid="link-cta-login">
                <Button variant="secondary" className="h-11 rounded-xl" data-testid="button-cta-login">
                  Sign in
                </Button>
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2" data-testid="grid-proof">
              <Card className="agri-glass rounded-3xl p-5">
                <div className="text-xs text-muted-foreground">Irrigation decisions</div>
                <div className="mt-1 font-serif text-2xl">Water saved</div>
                <div className="mt-1 text-sm text-muted-foreground">Track liters, timing, and targets per field.</div>
              </Card>
              <Card className="agri-glass rounded-3xl p-5">
                <div className="text-xs text-muted-foreground">Crop performance</div>
                <div className="mt-1 font-serif text-2xl">Yield clarity</div>
                <div className="mt-1 text-sm text-muted-foreground">Compare seasons and spot whats working.</div>
              </Card>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[28px] border bg-background/30" data-testid="img-hero">
              <img src={heroBg} alt="AgriSense background" className="h-[300px] w-full object-cover" />
            </div>
            <div className="pointer-events-none absolute -bottom-8 -left-6 hidden w-[55%] lg:block">
              <img src={illus} alt="Farm sensors" className="h-auto w-full drop-shadow-[0_30px_50px_rgba(0,0,0,0.18)]" />
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3" data-testid="grid-features">
          <Feature icon={<Wheat className="size-5 text-primary" strokeWidth={2.2} />} title="Crop profiles" desc="Stages, tasks, and notes that match how farmers work." testId="card-feature-crops" />
          <Feature icon={<ThermometerSun className="size-5 text-primary" strokeWidth={2.2} />} title="Weather intelligence" desc="Spot spray windows, heat stress, and rain timing per field." testId="card-feature-weather" />
          <Feature icon={<Droplets className="size-5 text-primary" strokeWidth={2.2} />} title="Irrigation tracking" desc="Log watering, compare usage, and stay in your moisture target." testId="card-feature-irrigation" />
          <Feature icon={<Leaf className="size-5 text-primary" strokeWidth={2.2} />} title="Pest & disease log" desc="Capture issues with photos and severity so nothing is missed." testId="card-feature-pests" />
          <Feature icon={<LineChart className="size-5 text-primary" strokeWidth={2.2} />} title="Analytics" desc="Water usage and crop performance trends across fields." testId="card-feature-analytics" />
          <Feature icon={<Radar className="size-5 text-primary" strokeWidth={2.2} />} title="Alerts & reminders" desc="Warnings you can trust, plus scheduled field reminders." testId="card-feature-alerts" />
        </div>
      </div>
    </div>
  );
}
