"use client";

import Link from "next/link";

export default function EventError() {
   return (
      <main>
         <div>
            <h2>Could not load event</h2>
            <p>
               The NASA EONET service may be temporarily unavailable. Please try
               again in a moment.
            </p>
            <div>
               <Link href="/">Back to events</Link>
            </div>
         </div>
      </main>
   );
}
