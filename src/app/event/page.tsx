import { notFound } from "next/navigation";
import type { EonetEvent } from "@lib/eonet.types";
import EventDetails from "@components/layout/EventDashboard";

type PageProps = {
   searchParams: Promise<{ event?: string }>;
};

const EONET_HOST = "eonet.gsfc.nasa.gov";

export default async function EventPage({ searchParams }: PageProps) {
   const { event: eventUrl } = await searchParams;

   if (!eventUrl) notFound();

   let parsed: URL;
   try {
      parsed = new URL(eventUrl);
   } catch {
      notFound();
   }
   if (parsed.hostname !== EONET_HOST) notFound();

   let res: Response | undefined;
   for (let attempt = 0; attempt < 3; attempt++) {
      res = await fetch(parsed.toString(), {
         next: { revalidate: 120 },
         signal: AbortSignal.timeout(8000),
      });
      if (res.ok) break;
      if (res.status < 500 && res.status !== 429) break;
      await new Promise((r) => setTimeout(r, 2 ** attempt * 1000));
   }
   if (!res || !res.ok) notFound();

   const event: EonetEvent = await res.json();

   return <EventDetails event={event} />;
}
