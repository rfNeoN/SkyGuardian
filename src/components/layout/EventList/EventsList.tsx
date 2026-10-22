// app/events/EventsList.tsx
import type { EonetResponse } from "./eonet.types";
import EventCard from "@/components/layout/EventList/EventCard";
import styles from "@styles/EventList.module.css";

type Props = {
  category?: string;
};

export default async function EventsList({ category }: Props) {
  const url = new URL("https://eonet.gsfc.nasa.gov/api/v3/events");
  url.searchParams.set("limit", "10");

  if (category) {
    url.searchParams.set("category", category);
  }

  const res = await fetch(url.toString(), {
    next: { revalidate: 120 },
  });

  if (!res.ok) throw new Error(`Failed: ${res.status}`);

  const data: EonetResponse = await res.json();

  if (data.events?.length === 0) {
    return(
      <p>No event has been recorded on this category</p>
    )
  }

  return (
    <div className={styles.grid}>
      {data.events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
