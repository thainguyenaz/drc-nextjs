import type { Metadata } from "next";
import LocationServicePage from "@/components/seo-template/LocationServicePage";
import { getLocationService, LOCATION_SERVICES_INDEXABLE } from "@/data/location-services";
import { buildMetadata } from "@/lib/seo";

const PATH = "/locations/scottsdale/cocaine-addiction-treatment";
const page = getLocationService(PATH)!;

export const metadata: Metadata = buildMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: PATH,
  noindex: !LOCATION_SERVICES_INDEXABLE,
});

export default function ScottsdaleCocaineAddictionTreatmentPage() {
  return <LocationServicePage page={page} />;
}
