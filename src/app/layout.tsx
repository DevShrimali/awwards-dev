import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Set up a custom font so Next.js handles it efficiently if needed, or we just rely on globals.css
// Standard Next.js font setup is fine, but we'll use our downloaded font for consistency.

export const metadata: Metadata = {
  title: "Senior UX Designer Portfolio",
  description: "Transforming complex systems into intuitive human experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#0a0a0a]">
        <div
          className="fixed inset-0 w-full h-full pointer-events-none z-[9999]"
          style={{
            backgroundImage: "url('/assets/noise-002.png')",
            backgroundRepeat: "repeat",
            opacity: 0.08
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
