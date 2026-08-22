import { getAuthEmailFrom, getResendApiKey, isGoogleAuthEnabled } from "@/lib/auth-env";
import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";

const googleConfigured = isGoogleAuthEnabled();
const resendApiKey = getResendApiKey();

export const authConfig = {
  trustHost: true,
  pages: {
    signIn: "/login",
    error: "/login",
    verifyRequest: "/login/check-email",
  },
  providers: [
    ...(googleConfigured
      ? [
          Google({
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
    Resend({
      apiKey: resendApiKey ?? "",
      from: getAuthEmailFrom(),
      sendVerificationRequest: async ({ identifier, url, provider }) => {
        if (!provider.apiKey) {
          throw new Error("Falta AUTH_RESEND_KEY o RESEND_API_KEY");
        }
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${provider.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: provider.from,
            to: identifier,
            subject: "Tu enlace para entrar a Reseñalo",
            html: `
              <p>Hola,</p>
              <p>Pulsa el botón para entrar a tu cuenta de Reseñalo. El enlace caduca en 24 horas.</p>
              <p><a href="${url}" style="display:inline-block;background:#16a34a;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:600">Entrar a Reseñalo</a></p>
              <p>Si no pediste este correo, puedes ignorarlo.</p>
            `,
            text: `Entra a Reseñalo con este enlace (caduca en 24 h): ${url}`,
          }),
        });

        if (!response.ok) {
          throw new Error(`Resend error ${response.status}: ${await response.text()}`);
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user?.id) {
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = String(token.id);
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const path = nextUrl.pathname;
      const isProtected =
        path.startsWith("/dashboard") || path.startsWith("/onboarding");

      if (isProtected && !isLoggedIn) {
        const login = new URL("/login", nextUrl);
        login.searchParams.set("callbackUrl", path);
        return Response.redirect(login);
      }

      if (path === "/login" && isLoggedIn) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      return true;
    },
  },
} satisfies NextAuthConfig;
