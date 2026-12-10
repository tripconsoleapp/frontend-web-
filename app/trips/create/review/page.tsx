import { AppShell } from "@/components/layout/app-shell";
import { FinalReview } from "@/components/trips/operations/final-review";

export default async function TripReviewRoute({
  searchParams,
}: {
  searchParams: Promise<{ tripId?: string }>;
}) {
  const { tripId } = await searchParams;

  return (
    <AppShell>
      <FinalReview tripId={tripId} />
    </AppShell>
  );
}
