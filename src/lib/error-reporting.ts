export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line no-console
  console.error("[error-boundary]", error, {
    route: window.location.pathname,
    ...context,
  });
}
