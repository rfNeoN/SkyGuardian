import styles from "@styles/Button.module.css";
import type { ReactNode, ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";

type ShapeProps =
   { square?: boolean; round?: never } | { round?: boolean; square?: never };

type ButtonProps = ComponentProps<"button"> & {
   children?: ReactNode;
   icon?: LucideIcon;
   iconSize?: number | "sm" | "md" | "lg";
   active?: boolean;
} & ShapeProps;

const ICON_SIZES = {
   sm: 20,
   md: 24,
   lg: 28,
} as const;

export default function Button({
   children,
   square,
   round,
   icon: Icon,
   iconSize = "md",
   active,
   ...props
}: ButtonProps) {
   const size = typeof iconSize === "number" ? iconSize : ICON_SIZES[iconSize];

   return (
      <button
         className={`${styles.button} ${square ? styles.square : ""} ${round ? styles.round : ""} ${active ? styles.active : ""}`}
         {...props}
      >
         {Icon && <Icon size={size} />}
         {children}
      </button>
   );
}
