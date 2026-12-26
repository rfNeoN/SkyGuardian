"use client";

import styles from "@styles/Hero.module.css";

export default function Hero() {
   return (
      <section className={styles.hero_wrapper}>
         <div className={styles.hero}>
            <h2>
               <span className={styles.title_desktop}>
                  Near-real-time monitoring of Earth&apos;s natural events
               </span>
               <span className={styles.title_mobile}>
                  Earth&apos;s natural events, tracked live
               </span>
            </h2>
            <p>Live NASA EONET Feed</p>
         </div>
      </section>
   );
}
