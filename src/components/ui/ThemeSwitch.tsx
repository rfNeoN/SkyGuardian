"use client";
import { useSyncExternalStore, CSSProperties } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, SunMoon } from "lucide-react";
import Button from "@components/ui/Button";

const emptySubscribe = () => () => {};

export default function ThemeSwitch() {
   const themeButtonStyle: CSSProperties = {
      position: "absolute",
      left: "2rem",
      top: "2rem",
   };

   // if theme provider did not renderd yet it shows a placeholder preventing layout shift
   const isHydrated = useSyncExternalStore(
      emptySubscribe,
      () => true,
      () => false,
   );

   const { setTheme, resolvedTheme } = useTheme();

   if (!isHydrated) return <Button style={themeButtonStyle} icon={SunMoon} />;

   if (resolvedTheme === "dark") {
      return (
         <Button
            style={themeButtonStyle}
            icon={Sun}
            square={true}
            onClick={() => setTheme("light")}
         />
      );
   }

   if (resolvedTheme === "light") {
      return (
         <Button
            style={themeButtonStyle}
            icon={Moon}
            square={true}
            onClick={() => setTheme("dark")}
         />
      );
   }
}
