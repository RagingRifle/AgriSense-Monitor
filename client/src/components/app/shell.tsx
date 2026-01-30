import * as React from "react";
import { Link, useLocation } from "wouter";
import {
  Bell,
  Compass,
  Droplets,
  LayoutDashboard,
  Leaf,
  LineChart,
  NotebookPen,
  Settings,
  Sprout,
  Tractor,
  Wheat,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/state/auth";
import { useAppState, useActiveFarm, useActiveField } from "@/state/app-state";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const nav = [
  { href: "/app", label: "Overview", icon: LayoutDashboard, testId: "link-nav-overview" },
  { href: "/app/fields", label: "Farms & Fields", icon: Tractor, testId: "link-nav-fields" },
  { href: "/app/crops", label: "Crop profiles", icon: Wheat, testId: "link-nav-crops" },
  { href: "/app/weather", label: "Weather", icon: Compass, testId: "link-nav-weather" },
  { href: "/app/irrigation", label: "Irrigation", icon: Droplets, testId: "link-nav-irrigation" },
  { href: "/app/pests", label: "Pests & disease", icon: Leaf, testId: "link-nav-pests" },
  { href: "/app/yield", label: "Yield", icon: Sprout, testId: "link-nav-yield" },
  { href: "/app/analytics", label: "Analytics", icon: LineChart, testId: "link-nav-analytics" },
  { href: "/app/notes", label: "Notes", icon: NotebookPen, testId: "link-nav-notes" },
];

function Brand() {
  return (
    <div className="flex items-center gap-3" data-testid="brand-app">
      <div className="grid size-10 place-items-center rounded-xl bg-primary/12 ring-1 ring-primary/20">
        <Sprout className="size-5 text-primary" strokeWidth={2.2} />
      </div>
      <div className="leading-tight">
        <div className="font-serif text-lg tracking-tight">AgriSense</div>
        <div className="text-xs text-muted-foreground">Prototype MVP</div>
      </div>
    </div>
  );
}

function FarmFieldSwitcher() {
  const { farms, fields, activeFarmId, activeFieldId, setActiveFarm, setActiveField, notifications } = useAppState();
  const activeFarm = useActiveFarm();

  const unread = notifications.filter((n) => !n.read).length;

  return (
    <Card className="agri-glass rounded-3xl p-4" data-testid="card-context-switcher">
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium text-muted-foreground" data-testid="text-context-title">
          Context
        </div>
        <div className="inline-flex items-center gap-2" data-testid="badge-unread">
          <Bell className="size-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{unread} unread</span>
        </div>
      </div>

      <div className="mt-3 grid gap-2">
        <div className="grid gap-1">
          <div className="text-xs text-muted-foreground">Farm</div>
          <Select value={activeFarmId} onValueChange={setActiveFarm}>
            <SelectTrigger className="rounded-2xl" data-testid="select-farm">
              <SelectValue placeholder="Select farm" />
            </SelectTrigger>
            <SelectContent>
              {farms.map((f) => (
                <SelectItem key={f.id} value={f.id} data-testid={`option-farm-${f.id}`}>
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-1">
          <div className="text-xs text-muted-foreground">Field</div>
          <Select value={activeFieldId} onValueChange={setActiveField}>
            <SelectTrigger className="rounded-2xl" data-testid="select-active-field">
              <SelectValue placeholder="Select field" />
            </SelectTrigger>
            <SelectContent>
              {fields
                .filter((p) => p.farmId === activeFarm?.id)
                .map((p) => (
                  <SelectItem key={p.id} value={p.id} data-testid={`option-field-${p.id}`}>
                    {p.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}

function NavItem(props: { href: string; label: string; icon: React.ComponentType<any>; testId: string }) {
  const [location] = useLocation();
  const active = location === props.href || (props.href !== "/app" && location.startsWith(props.href));
  const Icon = props.icon;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active}>
        <Link
          href={props.href}
          className={cn("rounded-xl")}
          data-testid={props.testId}
        >
          <Icon className="size-4" />
          <span>{props.label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export default function AppShell(props: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-dvh agri-surface agri-noise" data-testid="shell-app">
      <div className="absolute inset-0 agri-grid opacity-[0.25]" aria-hidden="true" />

      <SidebarProvider defaultOpen={true}>
        <Sidebar variant="floating" collapsible="icon" className="border-0 bg-transparent" data-testid="sidebar-app">
          <SidebarHeader className="gap-4 p-4">
            <Brand />
            <FarmFieldSwitcher />
          </SidebarHeader>
          <SidebarContent className="px-2">
            <SidebarMenu data-testid="menu-primary">
              {nav.map((item) => (
                <NavItem key={item.href} {...item} />
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4">
            <Separator className="mb-3" />
            <div className="flex items-center justify-between" data-testid="footer-user">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium" data-testid="text-user-name">
                  {user?.name ?? "Farmer"}
                </div>
                <div className="truncate text-xs text-muted-foreground" data-testid="text-user-role">
                  Farm operator
                </div>
              </div>
              <Button
                variant="secondary"
                className="rounded-xl"
                onClick={() => {
                  logout();
                  setLocation("/login");
                }}
                data-testid="button-logout"
              >
                Log out
              </Button>
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <main className="relative w-full px-4 py-8 md:px-8" data-testid="main-app">
          <div className="mx-auto w-full max-w-6xl">
            <div className="mb-6 flex items-center justify-end gap-2" data-testid="top-actions">
              <Button variant="secondary" className="rounded-xl" data-testid="button-settings">
                <Settings className="mr-2 size-4" />
                Settings
              </Button>
            </div>
            {props.children}
          </div>
        </main>
      </SidebarProvider>
    </div>
  );
}
