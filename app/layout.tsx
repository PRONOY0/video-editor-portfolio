import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

export const manrope = Manrope({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Video Editor Portfolio | Motion, Story & Visual Impact",
  description: "Professional video editor specializing in cinematic edits, motion graphics, and storytelling. Explore selected works, showreels, and creative projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope} antialiased`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
