export function reportError(where: string, error: unknown): void {
  if (!__DEV__) return;
  const code = (error as { code?: unknown } | null)?.code ?? 'no code';
  const message = error instanceof Error ? error.message : String(error);
  console.warn(`[nestled] ${where}: ${String(code)} ${message}`);
}
