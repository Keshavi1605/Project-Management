/**
 * File: app/(auth)/reset-password/page.tsx
 * Purpose: Password reset request UI.
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ResetPasswordPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-6">
      <Card className="w-full space-y-4">
        <h1 className="text-2xl font-semibold">Reset password</h1>
        <form className="space-y-3">
          <input className="w-full rounded-md border border-[var(--border)] p-2" placeholder="Email" type="email" />
          <Button type="submit">Send reset link</Button>
        </form>
      </Card>
    </main>
  );
}
