import { ModulePlaceholder } from "@/components/admin/module-placeholder";

export default function AdminServicesPage() {
  return (
    <ModulePlaceholder
      title="Services"
      permission="services.manage"
      plannedFeatures={["One catalog for hotels, restaurants, activities, private vehicles, KSRTC services and pilgrimage departures", "Link each listing to its Operator", "Price changes with an effective date; bookings keep their price snapshot"]}
      dependsOn="moving listing data from the frontend mock files to the backend"
    />
  );
}
