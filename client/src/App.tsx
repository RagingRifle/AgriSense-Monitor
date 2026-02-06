import * as React from "react";
import { Redirect, Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { queryClient } from "./lib/queryClient";
import { AuthProvider, useAuth } from "@/state/auth";
import { AppStateProvider } from "@/state/app-state";

import Landing from "@/pages/landing";
import Onboarding from "@/pages/onboarding";
import Login from "./pages/login";

import AppShell from "@/components/app/shell";
import OverviewPage from "@/pages/app/overview";
import FieldsPage from "@/pages/app/fields";
import CropsPage from "@/pages/app/crops";
import WeatherPage from "@/pages/app/weather";
import IrrigationPage from "@/pages/app/irrigation";
import PestsPage from "@/pages/app/pests";
import YieldPage from "@/pages/app/yield";
import AnalyticsPage from "@/pages/app/analytics";
import NotesPage from "@/pages/app/notes";

function ProtectedRoute(props: { path: string; component: React.ComponentType }) {
  const { isAuthed } = useAuth();
  const Component = props.component;

  if (!isAuthed) return <Redirect to="/login" />;
  return <Route path={props.path} component={Component} />;
}

function AppFrame(props: { children: React.ReactNode }) {
  return (
    <AppStateProvider>
      <AppShell>
        {props.children}
      </AppShell>
    </AppStateProvider>
  );
}

function Router() {
  const { isAuthed } = useAuth();

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/login" component={Login} />

      <Route
        path="/app"
        component={() => (
          <AppFrame>
            <OverviewPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/fields"
        component={() => (
          <AppFrame>
            <FieldsPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/crops"
        component={() => (
          <AppFrame>
            <CropsPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/weather"
        component={() => (
          <AppFrame>
            <WeatherPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/irrigation"
        component={() => (
          <AppFrame>
            <IrrigationPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/pests"
        component={() => (
          <AppFrame>
            <PestsPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/yield"
        component={() => (
          <AppFrame>
            <YieldPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/analytics"
        component={() => (
          <AppFrame>
            <AnalyticsPage />
          </AppFrame>
        )}
      />
      <Route
        path="/app/notes"
        component={() => (
          <AppFrame>
            <NotesPage />
          </AppFrame>
        )}
      />

      <Route
        path="/dashboard"
        component={() => <Redirect to={isAuthed ? "/app" : "/login"} />}
      />

      <ProtectedRoute path="/app/:rest*" component={() => <Redirect to="/app" />} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
