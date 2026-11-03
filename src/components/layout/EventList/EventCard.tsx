import styles from "@styles/EventCard.module.css";
import type { EonetEvent } from "../../../lib/eonet.types";
import StatusDot from "@/components/ui/StatusDot";
import { ExternalLink, Minus } from "lucide-react";
import Link from "next/link";

function getMapsUrl(event: EonetEvent): string | null {
   const point = event.geometry.find((g) => g.type === "Point");
   if (!point) return null;

   const coords = point.coordinates;
   if (!Array.isArray(coords) || coords.length < 2) return null;

   const [lng, lat] = coords as number[];
   return `https://www.google.com/maps?q=${lat},${lng}`;
}

export default function EventCard({ event }: { event: EonetEvent }) {
   const eventState = event.closed === null ? true : false;
   const mapsUrl = getMapsUrl(event);
   const hasDescription =
      typeof event.description === "string" && event.description.trim() !== "";

   return (
      <article className={styles.event_card}>
         <header className={styles.header}>
            <div className={styles.status_container}>
               <StatusDot isActive={eventState} />
               <Minus size={14} />
               <p>
                  First record:{" "}
                  {new Date(event.geometry[0].date).toLocaleString(undefined, {
                     dateStyle: "medium",
                     timeStyle: "short",
                  })}
               </p>

               {event.geometry.length > 1 && (
                  <>
                     <Minus size={14} />
                     <p>
                        Last record:{" "}
                        {new Date(event.geometry.at(-1)!.date).toLocaleString(
                           undefined,
                           {
                              dateStyle: "medium",
                              timeStyle: "short",
                           },
                        )}
                     </p>
                  </>
               )}
            </div>
            <p>{event.categories[0].title}</p>
         </header>

         <div className={styles.meta}>
            <h2 className={styles.title}>{event.title}</h2>

            {mapsUrl && (
               <Link
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link">
                  Google Map <ExternalLink size={14} />
               </Link>
            )}
         </div>

         <footer className={styles.footer}>
            {hasDescription ? (
               <p>{event.description}</p>
            ) : (
               <p className="mute">No description</p>
            )}
            <Link href={event.sources[0].url} className="link">
               Source: {event.sources[0].id} <ExternalLink size={14} />
            </Link>
         </footer>
      </article>
   );
}
