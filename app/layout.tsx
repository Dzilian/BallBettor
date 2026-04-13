import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BallBettor - AI Football Betting Platform",
  description: "Professional AI-powered football betting intelligence, parlay builder, and bet tracker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-900">{children}</body>
    </html>
  );
}
