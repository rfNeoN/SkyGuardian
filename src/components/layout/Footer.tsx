import styles from "@styles/Footer.module.css";
import Link from "next/link";

const EONET_URL = "https://eonet.gsfc.nasa.gov/";
const WAYMORPHIC_URL = "https://waymorphic.com/";
const OSM_COPYRIGHT = "https://www.openstreetmap.org/copyright";
const GITHUB_REPO = "https://github.com/rfNeoN/SkyGuardian";
const GITHUB_ISSUES = "https://github.com/rfNeoN/SkyGuardian/issues";
const MIT_LICENSE = "https://opensource.org/licenses/MIT";

export default function Footer() {
   return (
      <footer className={styles.footer}>
         <div className={styles.brand}>
            <p className={styles.brand_title}>Sky Guardian</p>
            <p className={styles.brand_subtitle}>
               Independent tracker for NASA EONET natural events.
            </p>
         </div>

         <div className={styles.attribution}>
            <p>
               Event data:{" "}
               <Link href={EONET_URL} target="_blank" rel="noopener noreferrer" className="link">
                  NASA EONET
               </Link>
            </p>
            <p>
               Map tiles:{" "}
               <Link href={WAYMORPHIC_URL} target="_blank" rel="noopener noreferrer" className="link">
                  Waymorphic
               </Link>
            </p>
            <p>
               Map data:{" "}
               <Link href={OSM_COPYRIGHT} target="_blank" rel="noopener noreferrer" className="link">
                  OpenStreetMap contributors
               </Link>
            </p>
         </div>

         <div className={styles.disclaimer}>
            <p>Sky Guardian is not affiliated with or endorsed by NASA.</p>
            <p>
               Event data may be delayed or incomplete and is not for emergency
               use.
            </p>
         </div>

         <div className={styles.meta}>
            <p>
               Made by NeoN ·{" "}
               <Link href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="link">
                  Source
               </Link>{" "}
               ·{" "}
               <Link href={GITHUB_ISSUES} target="_blank" rel="noopener noreferrer" className="link">
                  Issues
               </Link>
            </p>
            <p>
               © 2026 NeoN. Licensed under{" "}
               <Link href={MIT_LICENSE} target="_blank" rel="noopener noreferrer" className="link">
                  MIT
               </Link>
               .
            </p>
         </div>
      </footer>
   );
}