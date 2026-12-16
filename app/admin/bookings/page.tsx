import { ModulePlaceholder } from "@/components/admin/module-placeholder";

export default function AdminBookingsPage() {
  return (
    <ModulePlaceholder
      title="Trips & Bookings"
      permission="bookings.view"
      plannedFeatures={["Search trips and bookings; separate trip and booking status", "Pending confirmations, cancellation requests and failed payments", "Permission-controlled status changes, each written to the audit log"]}
      dependsOn="trip and booking records in the backend"
    />
  );
}
