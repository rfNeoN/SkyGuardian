"use client";

import styles from "@styles/CategoryFilter.module.css";
import { useQueryState } from "nuqs";
import Button from "@components/ui/Button";
import { EONET_CATEGORIES } from "@lib/eonet.categories";

export default function CategoryButtons() {
   const [category, setCategory] = useQueryState("category", {
      shallow: false,
   });

   return (
      <div className={styles.categories_container}>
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
