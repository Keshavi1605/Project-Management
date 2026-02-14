/**
 * File: app/(app)/projects/[projectId]/files/page.tsx
 * Purpose: File registry and visibility control surface.
 */

import { notFound } from "next/navigation";

import { TopBar } from "@/components/app/top-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { workspaceProjects } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

const files = [
  { id: "F-01", name: "Architecture-v4.pdf", visibility: "customer", version: "v4" },
  { id: "F-02", name: "Costing-internal.xlsx", visibility: "internal", version: "v2" },
  { id: "F-03", name: "Sprint-plan.docx", visibility: "customer", version: "v1" }
];

export default async function ProjectFilesPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} Files`} subtitle="Track version history with internal vs customer visibility controls." />

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Documents</h2>
          <Button>Upload file</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Visibility</TableHeaderCell>
              <TableHeaderCell>Version</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {files.map((file) => (
              <TableRow key={file.id}>
                <TableCell>{file.id}</TableCell>
                <TableCell>{file.name}</TableCell>
                <TableCell>{file.visibility}</TableCell>
                <TableCell>{file.version}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </main>
  );
}
