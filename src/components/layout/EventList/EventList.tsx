"use client";

import { useRef, useEffect } from "react";
import type { EonetEvent } from "@lib/eonet.types";
import EventCard from "@components/layout/EventList/EventCard";
import styles from "@styles/EventList.module.css";
import { toast } from "@lib/toast";
import { EONET_CATEGORIES } from "@lib/eonet.categories";
import { NuqsAdapter } from "nuqs/adapters/next";
import CategoryFilter from "@components/layout/CategoryFilter";

type Props = {
   events: EonetEvent[];
   category: string | undefined;
};

export default function EventList({ events, category }: Props) {
   const lastNonEmptyEvents = useRef<EonetEvent[]>([]);
   const lastToastedEmptyRef = useRef<EonetEvent[] | null>(null);

   const categoryTitle = category
      ? (EONET_CATEGORIES.find((c) => c.id === category)?.title ?? null)
      : null;

   const emptyMessage = categoryTitle
      ? `No ${categoryTitle} events recorded in the past 30 days`
      : "No events recorded in the past 30 days";

   useEffect(() => {
      if (events.length > 0) {
         lastNonEmptyEvents.current = events;
      }
   }, [events]);

   useEffect(() => {
      if (events.length === 0 && lastToastedEmptyRef.current !== events) {
         toast(emptyMessage, "info");
         lastToastedEmptyRef.current = events;
      }
   }, [events, emptyMessage]);

   const displayEvents =
      events.length > 0 ? events : lastNonEmptyEvents.current;

   if (displayEvents.length === 0) {
      return (
         <div className={styles.no_data_wrapper}>
            <NuqsAdapter>
               <CategoryFilter />
            </NuqsAdapter>
            <p>{emptyMessage}</p>
         </div>
      );
   }

   return (
      <section className={styles.list_wrapper}>
         <NuqsAdapter>
            <CategoryFilter />
         </NuqsAdapter>
         <div className={styles.list}>
            {displayEvents.map((event) => (
               <EventCard key={event.id} event={event} />
            ))}
         </div>
      </section>
   );
}
