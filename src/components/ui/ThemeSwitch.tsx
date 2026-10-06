"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export default function ThemeSwitch() {
   // if theme provider did not renderd yet it shows a placeholder preventing layout shift
   const isHydrated = useSyncExternalStore(
      emptySubscribe,
      () => true,
      () => false,
   );

   const { setTheme, resolvedTheme } = useTheme();

   if (!isHydrated) return <button>loading</button>;

   if (resolvedTheme === "dark") {
      return <button onClick={() => setTheme("light")}>light</button>;
   }

   if (resolvedTheme === "light") {
      return <button onClick={() => setTheme("dark")}>dark</button>;
   }
}
