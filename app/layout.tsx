import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Diet & Exercise Tracker",
  description: "Log your daily meals and exercise activities",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-brand-50">{children}</body>
    </html>
  );
}
