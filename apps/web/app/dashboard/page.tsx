import { signOutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireOrg } from "@/lib/session";
import { ORG_SEGMENTS } from "@resenalo/core";

function segmentLabel(value: string) {
  return ORG_SEGMENTS.find((segment) => segment.value === value)?.label ?? value;
}

export default async function DashboardPage() {
  const { user, organization } = await requireOrg();
  const trial = organization.trialEndsAt.toLocaleDateString("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-6 py-10">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Panel</p>
          <h1 className="text-2xl font-semibold tracking-tight">
            {organization.name}
          </h1>
        </div>
        <form action={signOutAction}>
          <Button type="submit" variant="outline">
            Salir
          </Button>
        </form>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Comercio listo</CardTitle>
          <CardDescription>
            Fundaciones F0: signup, organización y schema. El motor de
            invitaciones llega en F1.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="text-muted-foreground">Cuenta: </span>
            {user.email}
          </p>
          <p>
            <span className="text-muted-foreground">Slug: </span>
            {organization.slug}
          </p>
          <p>
            <span className="text-muted-foreground">Segmento: </span>
            {segmentLabel(organization.segment)}
          </p>
          <p>
            <span className="text-muted-foreground">Trial hasta: </span>
            {trial}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
