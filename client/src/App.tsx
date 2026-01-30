import * as React from "react";
import { Redirect, Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { queryClient } from "./lib/queryClient";
import { AuthProvider, useAuth } from "@/state/auth";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";

function ProtectedRoute(props: { path: string; component: React.ComponentType }) {
  const { isAuthed } = useAuth();
  const Component = props.component;

  if (!isAuthed) return <Redirect to="/login" />;
  return <Route path={props.path} component={Component} />;
}

function Router() {
  const { isAuthed } = useAuth();

  return (
    <Switch>
      <Route path="/" component={() => <Redirect to={isAuthed ? "/dashboard" : "/login"} />} />
      <Route path="/login" component={Login} />
      <ProtectedRoute path="/dashboard" component={Dashboard} />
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
