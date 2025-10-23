import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
  title: "Lat Pat — Webpage",
  description: "A modern, responsive webpage built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <header className="border-b border-black/[.08] dark:border-white/[.145]">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                className="dark:invert"
                src="/next.svg"
                alt="Logo"
                width={96}
                height={20}
                priority
              />
              <span className="font-medium tracking-tight hidden sm:inline">Lat Pat</span>
            </Link>
            <nav className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/"
                className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] h-9 px-4 flex items-center"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] h-9 px-4 flex items-center"
              >
                About
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">
          {children}
        </main>
        <footer className="border-t border-black/[.08] dark:border-white/[.145]">
          <div className="max-w-5xl mx-auto px-6 py-8 text-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="opacity-80">© {new Date().getFullYear()} Lat Pat. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a
                className="hover:underline hover:underline-offset-4"
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Next.js Docs
              </a>
              <a
                className="hover:underline hover:underline-offset-4"
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Vercel
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
