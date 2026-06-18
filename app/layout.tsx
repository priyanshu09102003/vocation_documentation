import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/custom/app_shell";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vocational Training Hub | Spectrum",
  description: "A curated documentation of vocational trainings with AI assistance",
  openGraph: {
    title: "Vocational Training Hub | Spectrum",
    description: "A curated documentation of vocational trainings with AI assistance",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="h-full overflow-hidden flex flex-col">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}