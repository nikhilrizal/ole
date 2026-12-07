import { cookies } from "next/headers";
import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";

import { siteUrl } from "@/lib/site";

import "./globals.css";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OLE SIKKIM — Discover. Share. Grow Locally.",
    template: "%s · OLE SIKKIM",
  },
  description:
    "Find services, businesses, jobs, rentals, stays, and local updates across Sikkim.",
  icons: {
    icon: "/brand/secondary-logo.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const saved = (await cookies()).get("ole-theme")?.value;
  const theme = saved === "dark" || saved === "light" ? saved : "system";
  return (
    <html lang="en" data-theme={theme}>
      <body className={`${nunito.variable} bg-page font-sans text-ink`}>
        {children}
      </body>
    </html>
  );
}
