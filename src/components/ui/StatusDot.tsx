import styles from "@styles/StatusDot.module.css";

type DOT_STATE = {
   isActive: boolean;
};

export default function StatusDot({ isActive }: DOT_STATE) {
   return (
      <div className={styles.dot_container}>
         <span
            className={` ${styles.dot} ${isActive === true ? styles.green : styles.red}`} />
         <span>{isActive === true ? "open" : "closed"}</span>
      </div>
   );
}
