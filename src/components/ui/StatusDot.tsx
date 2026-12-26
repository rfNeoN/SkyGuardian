import styles from "@styles/StatusDot.module.css";

type DOT_STATE = {
   isActive: boolean;
   stateText?: boolean;
};

export default function StatusDot({ isActive, stateText }: DOT_STATE) {
   return (
      <div className={styles.dot_container}>
         <span
            className={` ${styles.dot} ${isActive === true ? styles.green : styles.red}`}
         />
         {stateText ? <span>{isActive === true ? "open" : "closed"}</span> : ""}
      </div>
   );
}
