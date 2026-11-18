"use client";

import styles from "@styles/EventCard.module.css";
import type { EonetEvent } from "@lib/eonet.types";
import StatusDot from "@components/ui/StatusDot";
import { ArrowRight, ExternalLink, Minus } from "lucide-react";
import Link from "next/link";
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
      <article className={styles.event_card}>
         <header className={styles.event_header}>
            <div>
               <StatusDot isActive={eventState} />
               <Minus size={14} />
               <p>
                  {new Date(event.geometry.at(-1)!.date).toLocaleString(
                     undefined,
                     {
                        dateStyle: "medium",
                     },
                  )}
               </p>
               <Minus size={14} />
               <p>{event.categories[0].title}</p>
            </div>
            <div>
               <Link href={event.sources[0].url} className="link">
                  {event.sources[0].id} <ExternalLink size={14} />
               </Link>
            </div>
         </header>
         <div className={styles.event_title_wrapper}>
            <h2 className={styles.event_title}>{event.title}</h2>
         </div>
         <footer className={styles.event_footer}>
            <p className={styles.event_description}>
               {event.description ?? "No description"}
            </p>
            <Button onClick={handleMore}>
               {"More "} <ArrowRight size={14} />
            </Button>
         </footer>
      </article>
   );
}
