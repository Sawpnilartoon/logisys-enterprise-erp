import { AlertTriangle, RefreshCcw, Home } from "lucide-react";
import { Button } from "./button";

export const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="flex max-w-md flex-col items-center space-y-6 rounded-2xl border bg-card p-10 text-center shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="h-12 w-12" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Something went wrong</h1>
          <p className="text-muted-foreground">
            {error?.message || "An unexpected error occurred. Our team has been notified."}
          </p>
        </div>

        {error?.digest && (
          <div className="w-full rounded-md bg-muted p-2 font-mono text-xs text-muted-foreground overflow-hidden text-ellipsis">
            Error ID: {error.digest}
          </div>
        )}

        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <Button
            onClick={resetErrorBoundary}
            className="flex-1 gap-2"
          >
            <RefreshCcw className="h-4 w-4" />
            Try again
          </Button>
          <Button
            variant="outline"
            onClick={() => window.location.href = '/'}
            className="flex-1 gap-2"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ErrorFallback;
