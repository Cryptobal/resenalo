import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Reseñalo
          </Link>
          {session?.user ? (
            <Button asChild>
              <Link href="/dashboard">Ir al panel</Link>
            </Button>
          ) : (
            <Button asChild variant="outline">
              <Link href="/login">Entrar</Link>
            </Button>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-6 py-20">
        <p className="text-sm font-medium text-primary">Para pymes en Chile</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Convierte ventas y visitas reales en reseñas Google.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Cada venta online dispara una invitación. Cada cliente en el local
          deja reseña con un tap. Tú ves invitaciones, clicks y reseñas nuevas
          en un solo panel.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/login">Crear cuenta</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/login">Ya tengo cuenta</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
