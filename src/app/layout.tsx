import type { Metadata } from "next";
import { Cormorant_Garamond, Golos_Text, Jost } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

const cormorant = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// Веб-замена для Excentra Pro Light (коммерческий шрифт из презентации)
const accentSans = Jost({
  subsets: ["cyrillic", "latin"],
  weight: ["300", "400"],
  variable: "--font-accent-sans",
  display: "swap",
});

const golos = Golos_Text({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-golos",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Храм Живоначальной Троицы на Шаболовке — Официальный сайт",
    template: "%s · Храм Живоначальной Троицы на Шаболовке",
  },
  description:
    "Официальный сайт Храма Живоначальной Троицы на Шаболовке в Москве. Расписание богослужений, жизнь прихода, таинства, новости и помощь храму.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${accentSans.variable} ${golos.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory text-graphite">
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
