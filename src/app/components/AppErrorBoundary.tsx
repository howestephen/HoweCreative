import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";
import { errors } from "../data/site-content.json";

export function AppErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  // A missing page should never be indexed as content.
  useEffect(() => {
    if (!notFound) return;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [notFound]);

  const title = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : errors.interfaceTitle;
  const message =
    isRouteErrorResponse(error)
      ? error.data?.message || errors.renderFailure
      : error instanceof Error
        ? error.message
        : errors.portfolioFailure;

  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground/90">
      <div className="mx-auto max-w-3xl rounded-panel border border-border bg-card/95 p-8">
        <div className="mb-4 label-mono text-accent">
          {errors.recovery}
        </div>
        <h1 className="text-3xl text-foreground">{title}</h1>
        <p className="mt-4 font-mono text-sm leading-relaxed text-muted-foreground">{message}</p>
        {notFound ? (
          <a
            href="/"
            className="action-primary mt-6"
          >
            {errors.backToPortfolio}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="action-primary mt-6"
          >
            {errors.reload}
          </button>
        )}
      </div>
    </main>
  );
}
