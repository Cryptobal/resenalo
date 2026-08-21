import type { PrismaClient } from "@resenalo/db";
import { OrgNotFoundError, SlugTakenError } from "./errors";
import {
  trialEndsAt,
  validateOrganizationInput,
  type CreateOrganizationInput,
} from "./organization";

export async function getOrgOrThrow(db: PrismaClient, organizationId: string) {
  const org = await db.organization.findUnique({ where: { id: organizationId } });
  if (!org) {
    throw new OrgNotFoundError(organizationId);
  }
  return org;
}

export async function createOrganization(db: PrismaClient, input: CreateOrganizationInput) {
  const data = validateOrganizationInput(input);

  const existing = await db.organization.findUnique({ where: { slug: data.slug } });
  if (existing) {
    throw new SlugTakenError(data.slug);
  }

  return db.$transaction(async (tx) => {
    return tx.organization.create({
      data: {
        name: data.name,
        slug: data.slug,
        segment: data.segment,
        country: "CL",
        trialEndsAt: trialEndsAt(),
        memberships: {
          create: {
            userId: input.userId,
            role: "OWNER",
          },
        },
        locations: {
          create: {
            name: data.name,
            isDefault: true,
          },
        },
      },
    });
  });
}
