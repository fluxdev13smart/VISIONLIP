import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VISIONLIP AI | Visual Speech Research",
  description: "A consent-first visual speech research interface.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
