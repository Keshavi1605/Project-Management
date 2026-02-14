/**
 * File: app/(auth)/login/page.tsx
 * Purpose: Development login page for local testing.
 * Security: Uses demo auth endpoint; replace with Firebase token flow in production.
 */

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField, FormInput, FormLabel } from "@/components/ui/form";

const defaults = {
  email: "admin@projman.local",
  password: "Admin123!"
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(defaults.email);
  const [password, setPassword] = useState(defaults.password);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      setError("Invalid credentials. Use one of the demo accounts listed below.");
      setSubmitting(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6">
      <Card className="w-full space-y-4">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="text-sm opacity-75">Demo credentials are prefilled for local testing.</p>
        <form className="space-y-3" onSubmit={onSubmit}>
          <FormField>
            <FormLabel htmlFor="email">Email</FormLabel>
            <FormInput id="email" onChange={(e) => setEmail(e.target.value)} type="email" value={email} />
          </FormField>
          <FormField>
            <FormLabel htmlFor="password">Password</FormLabel>
            <FormInput id="password" onChange={(e) => setPassword(e.target.value)} type="password" value={password} />
          </FormField>
          <Button disabled={submitting} type="submit">
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <div className="space-y-1 text-xs opacity-80">
          <p>`admin@projman.local` / `Admin123!`</p>
          <p>`manager@projman.local` / `Manager123!`</p>
          <p>`expert@projman.local` / `Expert123!`</p>
          <p>`customer@projman.local` / `Customer123!`</p>
        </div>
        <Link className="text-sm underline" href="/reset-password">
          Forgot password?
        </Link>
      </Card>
    </main>
  );
}
