"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { isValidInternalPath } from "@lib/navigation";
import styles from "@styles/EventDashboard.module.css";
import type { EonetEvent } from "@lib/eonet.types";
import { ArrowLeft, ExternalLink } from "lucide-react";
import StatusDot from "@components/ui/StatusDot";
import dynamic from "next/dynamic";
import Footer from "@components/layout/Footer";

const EventMap = dynamic(() => import("@components/layout/EventMap"), {
   ssr: false,
   loading: () => <div className={styles.map_loading}>Loading map...</div>,
});

type Props = {
   event: EonetEvent;
};

export default function EventDetails({ event }: Props) {
   const isOpen = event.closed === null ? true : false;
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
      <main className={styles.dashboard}>
         <div className={styles.back_link}>
            <Link
               href={backHref}
               onClick={() => {
                  if (sessionStorage.getItem("event:from")) {
                     sessionStorage.setItem("event:scrollToEvents", "1");
                  }
               }}
               className="link"
            >
               <ArrowLeft size={16} />
               {"Back to events"}
            </Link>
         </div>

         <div className={styles.container}>
            <header>
               <div className={styles.event_status}>
                  <StatusDot isActive={isOpen} stateText={true} />
                  {"-"}
                  <p>{event.categories[0]?.title ?? "Uncategorized"}</p>
               </div>
               <div className={styles.event_title}>
                  <h1>{event.title}</h1>
                  <p>{event.description ?? "No description provided."}</p>
               </div>
            </header>

            <div className={styles.card_list}>
               <StatCard label="FIRST OBSERVED" value={formatDate(firstDate)} />
               <StatCard label="LAST OBSERVED" value={formatDate(lastDate)} />
               <StatCard
                  label="SOURCE"
                  value={event.sources.map((src) => (
                     <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link"
                     >
                        {src.id} <ExternalLink size={16} />
                     </a>
                  ))}
               />
            </div>

            {event.geometry.length > 0 && (
               <div className={styles.map_wrapper}>
                  <EventMap event={event} />
               </div>
            )}

            <div className={styles.history_wrapper}>
               <>TRACK HISTORY</>
               {event.geometry.length === 0 ? (
                  <p>No geometry recorded.</p>
               ) : (
                  <ul className={styles.list}>
                     {event.geometry.map((geo, i) => (
                        <li key={i} className={styles.item}>
                           <span>{String(i + 1).padStart(2, "0")} </span>
                           <p>{formatDate(geo.date)}</p>
                           <p>
                              {geo.magnitudeValue !== undefined && (
                                 <>
                                    {geo.magnitudeValue === null
                                       ? "Null"
                                       : geo.magnitudeValue}
                                    {geo.magnitudeUnit
                                       ? ` ${geo.magnitudeUnit}`
                                       : ""}
                                 </>
                              )}
                           </p>
                        </li>
                     ))}
                  </ul>
               )}
            </div>
         </div>
         <Footer />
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

function StatCard({
   label,
   value,
}: {
   label: string;
   value: string | number | ReactNode;
}) {
   return (
      <div className={styles.stat_card}>
         <span className={styles.stat_label}>{label}</span>
         <span className={styles.stat_value}>{value}</span>
      </div>
   );
}
