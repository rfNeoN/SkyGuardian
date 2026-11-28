"use client";

import styles from "@styles/Hero.module.css";
import ThemeSwitch from "@components/ui/ThemeSwitch";
import { ArrowBigDownDash } from "lucide-react";
import GithubCorner from "@components/ui/GithubCorner";

export default function Hero() {
   return (
      <section className={styles.hero_wrapper}>
         <GithubCorner
            href="https://github.com/rfNeoN/SkyGuardian"
            position="right"
         />
         <ThemeSwitch />
         <div className={styles.hero_content}>
            <h1 className={styles.hero_title}>Sky Guardian</h1>
            <p className={styles.hero_subtitle}>
               Near-real-time monitoring of Earth&apos;s natural events
            </p>
         </div>
         <div className={styles.scroll_indicator}>
            <ArrowBigDownDash size={20} />
         </div>
      </section>
   );
}
