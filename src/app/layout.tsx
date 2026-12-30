import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import "highlight.js/styles/github-dark.css";

import { MuiProvider } from "@/components/providers/mui-provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function resolveMetadataBase(): URL {
  const raw = process.env.BETTER_AUTH_URL?.trim().replace(/^["']|["']$/g, "");
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      // Fall through to a safe default when the env value is malformed.
    }
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: "KaratRust — Learn Rust by writing real code",
    template: "%s · KaratRust",
  },
  description:
    "Interactive Rust learning platform with graded lessons, a browser editor, instant compiler feedback, and XP/streak progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <MuiProvider>{children}</MuiProvider>
        <Toaster />
      </body>
    </html>
  );
}
