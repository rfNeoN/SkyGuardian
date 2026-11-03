"use client";

import type { EonetEvent } from "../../../lib/eonet.types";
import EventCard from "@/components/layout/EventList/EventCard";
import styles from "@styles/EventList.module.css";

type Props = {
   events: EonetEvent[];
};

export default function EventList({ events }: Props) {
   if (events.length === 0) {
      return <p>No event has been recorded on this category</p>;
   }

   return (
      <div className={styles.grid}>
         {events.map((event) => (
            <EventCard key={event.id} event={event} />
         ))}
      </div>
   );
}
