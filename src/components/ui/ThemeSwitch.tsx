"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, SunMoon } from "lucide-react";
import Button from "@components/ui/Button";

const emptySubscribe = () => () => {};

export default function ThemeSwitch() {
   // if theme provider did not renderd yet it shows a placeholder preventing layout shift
   const isHydrated = useSyncExternalStore(
      emptySubscribe,
      () => true,
      () => false,
   );

   const { setTheme, resolvedTheme } = useTheme();

   if (!isHydrated) return <Button icon={SunMoon} iconSize={"sm"} />;

   if (resolvedTheme === "dark") {
      return (
         <Button
            icon={Sun}
            iconSize={"sm"}
            square={true}
            onClick={() => setTheme("light")}
         />
      );
   }

   if (resolvedTheme === "light") {
      return (
         <Button
            icon={Moon}
            iconSize={"sm"}
            square={true}
            onClick={() => setTheme("dark")}
         />
      );
   }
}
