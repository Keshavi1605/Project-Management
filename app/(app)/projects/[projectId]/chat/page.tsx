/**
 * File: app/(app)/projects/[projectId]/chat/page.tsx
 * Purpose: Project communication stream with participant-focused updates.
 */

import { notFound } from "next/navigation";

import { TopBar } from "@/components/app/top-bar";
import { Card } from "@/components/ui/card";
import { FormField, FormInput, FormLabel } from "@/components/ui/form";
import { workspaceProjects } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

const messages = [
  { id: "m1", user: "Manager", text: "Please verify milestone-2 API contract before EOD." },
  { id: "m2", user: "Expert", text: "Uploaded latest spec in files. Waiting for customer review." },
  { id: "m3", user: "Customer", text: "Confirmed. Please proceed with staging rollout." }
];

export default async function ProjectChatPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} Chat`} subtitle="Participant-only conversation stream with audit visibility." />

      <Card className="space-y-3">
        {messages.map((message) => (
          <article className="rounded-md border border-[var(--border)] p-3" key={message.id}>
            <p className="text-xs uppercase tracking-wide opacity-60">{message.user}</p>
            <p className="mt-1 text-sm">{message.text}</p>
          </article>
        ))}
      </Card>

      <Card>
        <FormField>
          <FormLabel htmlFor="chat-msg">New message</FormLabel>
          <FormInput id="chat-msg" placeholder="Type update to team/customer" />
        </FormField>
      </Card>
    </main>
  );
}
