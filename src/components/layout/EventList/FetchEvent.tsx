import type { EonetResponse } from "@lib/eonet.types";
import EventList from "@/components/layout/EventList/EventList";

type Props = {
   category?: string;
};

export default async function FetchEvent({ category }: Props) {
   const url = new URL("https://eonet.gsfc.nasa.gov/api/v3/events");
   url.searchParams.set("limit", "10");
   url.searchParams.set("days", "30");

   if (category) {
      url.searchParams.set("category", category);
   }

   const res = await fetch(url.toString(), {
      next: { revalidate: 120 },
   });

   if (!res.ok) throw new Error(`Failed: ${res.status}`);

   const data: EonetResponse = await res.json();

   return <EventList events={data.events ?? []} category={category} />;
}
