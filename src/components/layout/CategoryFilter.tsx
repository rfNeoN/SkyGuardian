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
      <section
         className={styles.categories_wrapper}
         id="events"
         ref={containerRef}
      >
         <header>
            <h3>Categories</h3>
            <p>Showing 10 recent events</p>
         </header>
         <div className={styles.categories}>
            {EONET_CATEGORIES.map(({ id, title, icon: Icon }) => (
               <Button
                  key={id ?? "all"}
                  onClick={() => setCategory(id)}
                  icon={Icon}
                  iconSize="sm"
                  active={category === id}
                  round
               >
                  {title}
               </Button>
            ))}
         </div>
      </section>
   );
}
