import type { Metadata } from "next";
import { Inter, Anton_SC, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const antonSC = Anton_SC({ weight: ['400'], subsets: ['latin'], variable: '--font-anton-sc' });
const bricolage = Bricolage_Grotesque({ weight: ['400', '500', '700'], subsets: ['latin'], variable: '--font-bricolage' });

export const metadata: Metadata = {
  title: "Lyria",
  description: "A home for the sonic adventurers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", inter.variable, antonSC.variable, bricolage.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
