"use client";

import { dismissToast, useToastStore } from "@/lib/toast";
import styles from "@styles/Toaster.module.css";

const TOAST_ICONS: Record<string, string> = {
   success: "✓",
   error: "✕",
   info: "i",
   warning: "!",
};

export function Toaster() {
   const toasts = useToastStore((state) => state.toasts);

   return (
      <div className={styles.viewport} aria-live="polite" aria-atomic="false">
         {toasts.map((toastItem) => (
            <div
               key={toastItem.id}
               role="status"
               onClick={() => dismissToast(toastItem.id)}
               className={[
                  styles.toast,
                  styles[toastItem.type],
                  toastItem.leaving ? styles.leaving : "",
               ].join(" ")}>
               <span className={styles.icon}>
                  {TOAST_ICONS[toastItem.type]}
               </span>
               <span className={styles.message}>{toastItem.message}</span>
            </div>
         ))}
      </div>
   );
}
