"use client";

import styles from "@styles/Header.module.css";
import ThemeSwitch from "@components/ui/ThemeSwitch";

export default function Header() {
   return (
      <header className={styles.header}>
         <h1>Sky Guardian</h1>
         <ThemeSwitch />
      </header>
   );
}
