import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-dvh agri-surface agri-noise" data-testid="page-not-found">
      <div className="absolute inset-0 agri-grid opacity-[0.35]" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-3xl items-center justify-center px-4 py-10">
        <Card className="agri-glass w-full max-w-lg rounded-3xl" data-testid="card-not-found">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="grid size-11 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
                <AlertCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="font-serif text-2xl tracking-tight" data-testid="text-404-title">Page not found</h1>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-404-subtitle">
                  That page doesnt exist in this prototype yet.
                </p>
                <div className="mt-5">
                  <Link href="/" data-testid="link-back-home">
                    <Button variant="secondary" className="rounded-xl" data-testid="button-back-home">
                      <ArrowLeft className="mr-2 size-4" />
                      Back to home
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
