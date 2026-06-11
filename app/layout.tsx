import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./../styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tick4All | Book Event Tickets via WhatsApp and Email",
  description:
    "Discover movies, concerts, football events, comedy shows, conferences, festivals, parties, and live events. Book tickets easily through WhatsApp or Email with prices in USD.",
  keywords: "event tickets, concert tickets, movie tickets, football tickets, comedy shows, festivals, book tickets, WhatsApp booking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
