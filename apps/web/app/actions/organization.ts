"use server";

import { auth } from "@/auth";
import { getUserMembership } from "@/lib/session";
import {
  InvalidOrganizationInputError,
  parseOrgSegment,
  SlugTakenError,
} from "@resenalo/core";
import { createOrganization } from "@resenalo/core/server";
import { prisma } from "@resenalo/db";
import { redirect } from "next/navigation";

export async function completeOnboarding(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const existing = await getUserMembership(session.user.id);
  if (existing) {
    redirect("/dashboard");
  }

  try {
    await createOrganization(prisma, {
      userId: session.user.id,
      name: String(formData.get("name") ?? ""),
      slug: String(formData.get("slug") ?? ""),
      segment: parseOrgSegment(String(formData.get("segment") ?? "")),
    });
  } catch (error) {
    if (error instanceof InvalidOrganizationInputError) {
      redirect(`/onboarding?error=${encodeURIComponent(error.message)}`);
    }
    if (error instanceof SlugTakenError) {
      redirect("/onboarding?error=Ese%20slug%20ya%20est%C3%A1%20en%20uso");
    }
    throw error;
  }

  redirect("/dashboard");
}
