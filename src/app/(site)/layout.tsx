import { Montserrat } from "next/font/google";

import { AppHeader } from "@/components/app-header";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-montserrat",
  display: "swap",
});

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${montserrat.variable} site-shell flex min-h-screen flex-col`}>
      <AppHeader />
      <div className="flex-1">{children}</div>
    </div>
  );
}
