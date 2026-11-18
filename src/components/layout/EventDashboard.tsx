"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isValidInternalPath } from "@lib/navigation";
import styles from "@styles/EventDashboard.module.css";
import type { EonetEvent } from "@lib/eonet.types";

type Props = {
   event: EonetEvent;
};

export default function EventDetails({ event }: Props) {
   const isOpen = event.closed === null;
   const firstDate = event.geometry[0]?.date;
   const lastDate = event.geometry.at(-1)?.date;

   const [backHref, setBackHref] = useState("/");
   useEffect(() => {
      const stored = sessionStorage.getItem("event:from");
      if (isValidInternalPath(stored)) {
         setBackHref(stored);
      }
   }, []);

   return (
      <main className={styles.page}>
         <Link
            href={backHref}
            onClick={() => {
               if (sessionStorage.getItem("event:from")) {
                  sessionStorage.setItem("event:scrollToEvents", "1");
               }
            }}
         >
            ← Back to events
         </Link>

         <h1 className={styles.title}>{event.title}</h1>

         <p>
            {event.categories[0]?.title ?? "Uncategorized"} —{" "}
            {isOpen ? "Open" : "Closed"}
         </p>

         <p>{event.description ?? "No description provided."}</p>

         <h2>Details</h2>
         <ul className={styles.list}>
            <li>First observed: {formatDate(firstDate)}</li>
            <li>Last observed: {formatDate(lastDate)}</li>
            <li>Track points: {event.geometry.length}</li>
         </ul>

         <h2>Sources</h2>
         {event.sources.length === 0 ? (
            <p>No sources linked.</p>
         ) : (
            <ul className={styles.list}>
               {event.sources.map((src) => (
                  <li key={src.id} className={styles.item}>
                     <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                     >
                        {src.url}
                     </a>
                  </li>
               ))}
            </ul>
         )}

         <h2>Track history</h2>
         {event.geometry.length === 0 ? (
            <p>No geometry recorded.</p>
         ) : (
            <ul className={styles.list}>
               {event.geometry.map((geo, i) => (
                  <li key={i} className={styles.item}>
                     {formatDate(geo.date)}
                     {geo.magnitudeValue !== undefined && (
                        <>
                           {" "}
                           — {geo.magnitudeValue}
                           {geo.magnitudeUnit ? ` ${geo.magnitudeUnit}` : ""}
                        </>
                     )}
                  </li>
               ))}
            </ul>
         )}
      </main>
   );
}

function formatDate(date?: string) {
   if (!date) return "—";
   return new Date(date).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
   });
}
