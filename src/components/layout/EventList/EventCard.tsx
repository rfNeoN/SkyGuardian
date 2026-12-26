"use client";

import styles from "@styles/EventCard.module.css";
import type { EonetEvent } from "@lib/eonet.types";
import StatusDot from "@components/ui/StatusDot";
import { ArrowRight } from "lucide-react";
import Button from "@components/ui/Button";
import { useRouter } from "next/navigation";

export default function EventCard({ event }: { event: EonetEvent }) {
   const router = useRouter();
   const eventState = event.closed === null ? true : false;

   const handleMore = () => {
      const eventLink =
         event.link ?? `https://eonet.gsfc.nasa.gov/api/v3/events/${event.id}`;

      const from = `${window.location.pathname}${window.location.search}`;
      sessionStorage.setItem("event:from", from);

      router.push(`/event?event=${encodeURIComponent(eventLink)}`);
   };

   return (
      <article className={styles.event_card_wrapper}>
         <StatusDot isActive={eventState} />
         <div className={styles.event_data}>
            <div>
               <header>
                  <h2>{event.title}</h2>
               </header>
            </div>
            <div>
               <p className={styles.category_tag}>
                  {event.categories[0].title}
               </p>
               <p className={styles.date_tag}>
                  {new Date(event.geometry.at(-1)!.date).toLocaleString(
                     undefined,
                     {
                        dateStyle: "medium",
                     },
                  )}
               </p>
            </div>
         </div>
         <Button onClick={handleMore}>
            {"Details "} <ArrowRight size={14} />
         </Button>
      </article>
   );
}
