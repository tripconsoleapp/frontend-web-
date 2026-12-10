import { AppShell } from "@/components/layout/app-shell";
import { ServicesForm } from "@/components/trips/services-form";

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string; tripId?: string }>;
}) {
  const { template, tripId } = await searchParams;

  return (
    <AppShell>
      <ServicesForm template={template} tripId={tripId} />
    </AppShell>
  );
}
