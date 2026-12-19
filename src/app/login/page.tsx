import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  // Если пользователь уже вошёл, форма ему не нужна.
  const user = await getSessionUser();
  if (user) {
    redirect("/admin");
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-5xl leading-none tracking-[-0.03em]">
          Sign in.
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Admin area for managing the site content.
        </p>

        <div className="mt-8">
          <LoginForm />
        </div>

      {/*
        Подсказка с демо-доступом нужна только при локальном запуске.
        В продакшене она превратилась бы в готовую инструкцию для того,
        кто захочет войти в админку, поэтому там не показывается вовсе.
      */}
        {process.env.NODE_ENV === "development" && (
          <p className="mt-6 border border-dashed border-foreground/25 p-3 text-xs text-muted-foreground">
            Demo access: <span className="font-mono">admin@example.com</span> /{" "}
            <span className="font-mono">admin12345</span>
          </p>
        )}
      </div>
    </div>
  );
}
