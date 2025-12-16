import type { Metadata } from "next";
import { Rajdhani, Orbitron } from "next/font/google";
import { Navigation } from "@/components/Navigation";
import { Providers } from "@/components/Providers";
import "./globals.css";

const rajdhani = Rajdhani({
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arc Raiders Cheat Sheet - Item Guide",
  description: "Interaktiver Guide für Arc Raiders Items - Recycling, Verkauf und mehr",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${rajdhani.variable} ${orbitron.variable} font-sans antialiased bg-slate-950 text-slate-100 min-h-screen`}
      >
        <Providers>
          {/* Background Effects */}
          <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />
          <div className="fixed inset-0 bg-grid-pattern -z-10" />
          <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl -z-10" />
          <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl -z-10" />

          <Navigation />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
