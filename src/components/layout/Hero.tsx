"use client";

import styles from "@styles/Hero.module.css";
import ThemeSwitch from "@components/ui/ThemeSwitch";

export default function Hero() {
   return (
      <section className={styles.hero_wrapper}>
         <ThemeSwitch />
         <div className={styles.hero_content}>
            <h1 className={styles.hero_title}>Sky Guardian</h1>
            <p className={styles.hero_subtitle}>
               Track most recent earth natural event
            </p>
         </div>
      </section>
   );
}
