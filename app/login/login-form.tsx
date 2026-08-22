"use client";

import { sendMagicLink, signInWithGoogle } from "@/app/actions/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Enviando enlace…" : "Enviar magic link"}
    </Button>
  );
}

export function LoginForm({
  error,
  googleEnabled,
}: {
  error: string | null;
  googleEnabled: boolean;
}) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Entrar a Reseñalo</CardTitle>
        <CardDescription>
          Te enviamos un enlace al correo. Sin contraseñas.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        <form action={sendMagicLink} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Correo</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="tu@comercio.cl"
            />
          </div>
          <SubmitButton />
        </form>

        {googleEnabled ? (
          <>
            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">o</span>
              <Separator className="flex-1" />
            </div>
            <form action={signInWithGoogle}>
              <Button type="submit" variant="outline" className="w-full">
                Continuar con Google
              </Button>
            </form>
          </>
        ) : null}

        <p className="text-center text-sm text-muted-foreground">
          <Link href="/" className="underline-offset-4 hover:underline">
            Volver al inicio
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
