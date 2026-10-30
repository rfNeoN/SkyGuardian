import "@styles/global/globals.css";
import type { ReactNode } from "react";
import { Providers } from "@/app/providers";
import { Orbitron, Saira } from "next/font/google";
import { Toaster } from "@/components/ui/Toaster";
const orbitron = Orbitron({
   subsets: ["latin"],
   display: "swap",
   variable: "--font-orbitron",
});

const saira = Saira({
   subsets: ["latin"],
   display: "swap",
   variable: "--font-saira",
});

export default function RootLayout({ children }: { children: ReactNode }) {
   return (
      <html
         lang="en"
         className={`${orbitron.variable} ${saira.variable}`}
         suppressHydrationWarning>
         <body>
            <Providers>{children}</Providers>
            <Toaster />
         </body>
      </html>
   );
}
