import type { EonetResponse } from "./eonet.types";
import EventCard from "@/components/layout/EventList/EventCard";
import styles from "@styles/EventList.module.css";

export default async function EventsList() {
   const res = await fetch(
      "https://eonet.gsfc.nasa.gov/api/v3/events?limit=10",
      {
         next: { revalidate: 120 },
      },
   );

   if (!res.ok) throw new Error(`Failed: ${res.status}`);
   const data: EonetResponse = await res.json();

   return (
      <div>
         <div className={styles.grid}>
            {data.events.map((event) => (
               <EventCard key={event.id} event={event} />
            ))}
         </div>
      </div>
   );
}
