import { auth } from "@/auth";
import { getOrgOrThrow } from "@resenalo/core/server";
import { prisma } from "@resenalo/db";
import { redirect } from "next/navigation";

export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session.user;
}

export async function getUserMembership(userId: string) {
  return prisma.membership.findFirst({
    where: { userId },
    include: { organization: true },
    orderBy: { createdAt: "asc" },
  });
}

export async function requireOrg() {
  const user = await requireUser();
  const membership = await getUserMembership(user.id);

  if (!membership) {
    redirect("/onboarding");
  }

  const organization = await getOrgOrThrow(prisma, membership.organizationId);
  return { user, membership, organization };
}
