import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  ),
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MuiProvider>{children}</MuiProvider>
        <Toaster richColors theme="light" position="top-right" />
      </body>
    </html>
  );
}
