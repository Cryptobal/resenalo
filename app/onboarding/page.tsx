import { OnboardingForm } from "@/app/onboarding/onboarding-form";
import { auth } from "@/auth";
import { getUserMembership } from "@/lib/session";
import { ORG_SEGMENTS } from "@resenalo/core";
import { redirect } from "next/navigation";

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const membership = await getUserMembership(session.user.id);
  if (membership) {
    redirect("/dashboard");
  }

  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <OnboardingForm
        error={error ?? null}
        segments={ORG_SEGMENTS.map((segment) => ({
          value: segment.value,
          label: segment.label,
          description: segment.description,
        }))}
      />
    </div>
  );
}
