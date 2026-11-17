import styles from "@styles/EventCard.module.css";
import type { EonetEvent } from "@lib/eonet.types";
import StatusDot from "@components/ui/StatusDot";
import { ExternalLink, Minus } from "lucide-react";
import Link from "next/link";

export default function EventCard({ event }: { event: EonetEvent }) {
   const eventState = event.closed === null ? true : false;
   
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
            <p className={styles.event_description}>
               {event.description ?? "No description"}
            </p>
         </div>
      </article>
   );
}
