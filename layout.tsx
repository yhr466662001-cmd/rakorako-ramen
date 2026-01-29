import "./globals.css";
import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Sans_SC } from "next/font/google";

const jp = Noto_Sans_JP({ subsets: ["latin"], weight: ["400","700","900"], variable: "--font-jp" });
const sc = Noto_Sans_SC({ subsets: ["latin"], weight: ["400","700","900"], variable: "--font-sc" });

export const metadata: Metadata = {
  title: "Rako Rako Ramen | Frozen Tonkotsu Ramen",
  description: "Japanese-style frozen ramen. 12-hour house-made bone broth."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jp.variable} ${sc.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
