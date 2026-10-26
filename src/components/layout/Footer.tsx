import styles from "@styles/Footer.module.css";
import Link from "next/link";

export default function Footer() {
   return (
      <footer className={styles.footer}>
         <p>
            Made with ❤ by{" "}
            <Link
               href={"https://github.com/rfNeoN"}
               target="_blank"
               rel="noopener noreferrer"
               className="link">
               NeoN
            </Link>
         </p>
         <p>
            Data provided by{" "}
            <Link
               href={"https://eonet.gsfc.nasa.gov/"}
               target="_blank"
               rel="noopener noreferrer"
               className="link">
               NASA EONET
            </Link>
         </p>
      </footer>
   );
}
