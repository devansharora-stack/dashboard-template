import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Navigation from "@/components/Navigation";
import SessionProvider from "@/components/SessionProvider";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard application",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SessionProvider>
          <Navigation />
          <main className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8">
            {children}
          </main>
        </SessionProvider>
        <Analytics />
      </body>
    </html>
  );
}
