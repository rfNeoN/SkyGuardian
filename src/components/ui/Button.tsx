import styles from "@styles/Button.module.css"
import { ReactNode, ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> &{
   children: ReactNode;
}

export default function Button({children, ...props}: ButtonProps) {
   return(<button className={styles.button} {...props}>{children}</button>)
}