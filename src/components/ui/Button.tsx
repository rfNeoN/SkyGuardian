import styles from "@styles/Button.module.css";
import { ReactNode, ComponentProps } from "react";
import { LucideIcon } from "lucide-react";

type ButtonProps = ComponentProps<"button"> & {
   children?: ReactNode;
   square?: boolean;
   icon?: LucideIcon;
   iconSize?: number | "sm" | "md" | "lg";
};

const ICON_SIZES = {
   sm: 20,
   md: 24,
   lg: 28,
} as const;

export default function Button({
   children,
   square,
   icon: Icon,
   iconSize = "md",
   ...props
}: ButtonProps) {
   const size = typeof iconSize === "number" ? iconSize : ICON_SIZES[iconSize];
   return (
      <button
         className={`${styles.button} ${square ? styles.square : ""}`}
         {...props}>
         {Icon && <Icon size={size} />}
         {children}
      </button>
   );
}
