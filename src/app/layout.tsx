import type { Metadata } from "next";
import { Lato, Rubik } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

const rubik = Rubik({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-rubik" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-lato" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.matrabali.com"),
  title: {
    default: "Room, Yoga, Coworking, Coliving, Surfcamp - Matra Bali",
    template: "%s - Matra Bali",
  },
  description:
    "Matra Bali is a family-run guest house in Canggu with clean, spacious rooms, a green garden, Pranava Yoga, a surf camp and coliving & coworking.",
  keywords: ["matra bali", "matra bali guest house", "pranava yoga", "matra bali surf camp", "matra coliving", "matra coworking"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${rubik.variable} ${lato.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
