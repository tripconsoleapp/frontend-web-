"use client";

import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { DocumentsCenter } from "@/components/documents/documents-center";

export default function DocumentsPage() {
  return (
    <AppShell>
      <Suspense fallback={null}>
        <DocumentsCenter />
      </Suspense>
    </AppShell>
  );
}
