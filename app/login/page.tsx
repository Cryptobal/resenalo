import { LoginForm } from "@/app/login/login-form";
import { auth } from "@/auth";
import { isGoogleAuthEnabled } from "@/lib/auth-env";
import { redirect } from "next/navigation";

const ERROR_MESSAGES: Record<string, string> = {
  EmailRequired: "Ingresa un correo válido.",
  Configuration:
    "Auth no está configurado. Revisa AUTH_SECRET y la API key de Resend.",
  AccessDenied: "Acceso denegado.",
  Verification: "El enlace es inválido o ya se usó. Pide uno nuevo.",
  OAuthAccountNotLinked:
    "Ese correo ya está asociado a otro método de acceso. Entra con el mismo método de siempre.",
  GoogleDisabled: "El acceso con Google no está habilitado. Usa el magic link.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const { error } = await searchParams;
  const message = error ? (ERROR_MESSAGES[error] ?? "No se pudo iniciar sesión. Inténtalo de nuevo.") : null;
  const googleEnabled = isGoogleAuthEnabled();

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <LoginForm error={message} googleEnabled={googleEnabled} />
    </div>
  );
}
