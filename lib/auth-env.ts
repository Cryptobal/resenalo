function readEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export function isGoogleAuthEnabled(): boolean {
  return Boolean(readEnv("AUTH_GOOGLE_ID") && readEnv("AUTH_GOOGLE_SECRET"));
}

export function getResendApiKey(): string | undefined {
  return readEnv("AUTH_RESEND_KEY") ?? readEnv("RESEND_API_KEY");
}

export function getAuthEmailFrom(): string {
  return readEnv("AUTH_EMAIL_FROM") ?? "Reseñalo <noreply@resenalo.cl>";
}
