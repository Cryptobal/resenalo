"use server";

import { signIn, signOut } from "@/auth";
import { isGoogleAuthEnabled } from "@/lib/auth-env";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

export async function sendMagicLink(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email) {
    redirect("/login?error=EmailRequired");
  }

  try {
    await signIn("resend", {
      email,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect(`/login?error=${error.type}`);
    }
    throw error;
  }
}

export async function signInWithGoogle() {
  if (!isGoogleAuthEnabled()) {
    redirect("/login?error=GoogleDisabled");
  }

  try {
    await signIn("google", { redirectTo: "/dashboard" });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect(`/login?error=${error.type}`);
    }
    throw error;
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
