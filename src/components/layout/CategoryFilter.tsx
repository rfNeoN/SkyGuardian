"use client";

import styles from "@styles/CategoryFilter.module.css";
import { useQueryState } from "nuqs";
import Button from "@components/ui/Button";
import { EONET_CATEGORIES } from "@lib/eonet.categories";
import { useEffect, useRef } from "react";

export default function CategoryButtons() {
   const [category, setCategory] = useQueryState("category", {
      shallow: false,
   });

   const containerRef = useRef<HTMLDivElement>(null);
   useEffect(() => {
      if (sessionStorage.getItem("event:scrollToEvents") === "1") {
         sessionStorage.removeItem("event:scrollToEvents");
         containerRef.current?.scrollIntoView();
      }
   }, []);

   return (
      <div
         className={styles.categories_container}
         id="events"
         ref={containerRef}
      >
         <h2>Event Categories</h2>
         <div className={styles.categories_wrapper}>
            {EONET_CATEGORIES.map(({ id, title, icon: Icon }) => (
               <Button
                  key={id ?? "all"}
                  onClick={() => setCategory(id)}
                  icon={Icon}
                  iconSize="sm"
                  disabled={category === id}
               >
                  {title}
               </Button>
            ))}
         </div>
      </div>
   );
}
