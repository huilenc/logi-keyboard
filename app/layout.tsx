import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const sofiaRegular = localFont({
  src: "./fonts/SofiaProSemiBold.ttf",
  variable: "--font-sofia",
  preload: true,
  weight: "400",
});

const gothicBold = localFont({
  src: "./fonts/gothicb.ttf",
  variable: "--font-gothic",
  preload: true,
  weight: "700",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Keyboard 3D",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sofiaRegular.variable} ${gothicBold.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
