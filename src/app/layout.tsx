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
  title: "GHOST.HOSTING.PLATFORM | Secure Bot Deployment",
  description: "Next-generation automated instance hosting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow">
            {children}
          </main>
          <footer className="py-10 border-t bg-white">
            <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-medium">
              <p>© {new Date().getFullYear()} GHOST.HOSTING.PLATFORM. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-slate-900 transition">Terms</a>
                <a href="#" className="hover:text-slate-900 transition">Privacy</a>
                <a href="#" className="hover:text-slate-900 transition">Support</a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
