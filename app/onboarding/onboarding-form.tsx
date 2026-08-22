"use client";

import { completeOnboarding } from "@/app/actions/organization";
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
import { slugify } from "@resenalo/core";
import { useMemo, useState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? "Creando comercio…" : "Crear comercio"}
    </Button>
  );
}

type SegmentOption = {
  value: string;
  label: string;
  description: string;
};

export function OnboardingForm({
  error,
  segments,
}: {
  error: string | null;
  segments: SegmentOption[];
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [segment, setSegment] = useState(segments[0]?.value ?? "ONLINE");

  const computedSlug = useMemo(() => {
    if (slugTouched) return slug;
    return slugify(name);
  }, [name, slug, slugTouched]);

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Configura tu comercio</CardTitle>
        <CardDescription>
          Nombre, URL pública y si vendes online, en local, o ambos.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={completeOnboarding} className="space-y-5">
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="name">Nombre del comercio</Label>
            <Input
              id="name"
              name="name"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Panadería López"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Slug público</Label>
            <Input
              id="slug"
              name="slug"
              required
              minLength={3}
              maxLength={48}
              value={computedSlug}
              onChange={(event) => {
                setSlugTouched(true);
                setSlug(event.target.value);
              }}
              placeholder="panaderia-lopez"
            />
            <p className="text-xs text-muted-foreground">
              Se usará en /r/{computedSlug || "tu-slug"}
            </p>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium">Segmento</legend>
            {segments.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer gap-3 rounded-lg border border-border p-3 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
              >
                <input
                  type="radio"
                  name="segment"
                  value={option.value}
                  checked={segment === option.value}
                  onChange={() => setSegment(option.value)}
                  className="mt-1"
                />
                <span>
                  <span className="block text-sm font-medium">{option.label}</span>
                  <span className="block text-sm text-muted-foreground">
                    {option.description}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>

          {segment === "ONLINE" ? (
            <Alert>
              <AlertDescription>
                Google Business Profile exige contacto presencial (local, showroom
                o retiro en tienda). Un e-commerce puro sin retiro no califica
                para reseñas Google; en F4 ofrecemos Facebook o widget propio.
              </AlertDescription>
            </Alert>
          ) : null}

          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
