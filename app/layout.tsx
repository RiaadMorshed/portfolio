import "./globals.css";
import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `${profile.name} — Backend & Platform Engineer`,
  description: profile.summary,
  openGraph: {
    title: `${profile.name} — Backend & Platform Engineer`,
    description: profile.summary,
    type: "profile",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
