import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Gema Akuntabilitas — Quiz Interaktif BPK RI",
  description:
    "Uji pemahaman Anda seputar akuntabilitas dalam konteks BPK RI, INTOSAI, dan INCOSAI melalui quiz interaktif ini.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        {/* Supergrafis INCOSAI — dekoratif di pojok kanan bawah */}
        <div
          className="fixed bottom-0 right-0 w-[200px] md:w-[280px] lg:w-[360px] h-auto pointer-events-none select-none z-0 opacity-[0.15]"
          aria-hidden="true"
        >
          <img
            src="/supergrafis.png"
            alt=""
            className="w-full h-auto object-contain"
          />
        </div>
      </body>
    </html>
  );
}