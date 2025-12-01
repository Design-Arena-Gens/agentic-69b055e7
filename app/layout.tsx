import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Camel Caravan Weighing System",
  description: "Weight tracking system for camel caravan cargo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
