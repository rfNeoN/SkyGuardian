"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { isValidInternalPath } from "@lib/navigation";
import { ArrowLeft } from "lucide-react";
import styles from "@styles/EventDashboard.module.css";

export default function EventError() {
   const [backHref, setBackHref] = useState("/");
   useEffect(() => {
      const stored = sessionStorage.getItem("event:from");
      if (isValidInternalPath(stored)) setBackHref(stored);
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

         <div className={styles.error_container}>
            <div className={styles.error_message}>
               <h2>Could not load event</h2>
               <p>
                  The NASA EONET service may be temporarily unavailable. Please
                  try again in a moment.
               </p>
            </div>
         </div>
      </main>
   );
}
