import { Fredoka } from "next/font/google";

/**
 * Landing-only display face. Applied as a CSS variable on the homepage
 * wrapper so headings feel rounded and playful without changing the app-wide
 * Geist typography.
 */
export const fredoka = Fredoka({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fredoka",
});
