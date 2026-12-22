import type { Metadata } from "next";
import { Gabarito } from "next/font/google";
import "./globals.css";

const fonte = Gabarito({ subsets: ["latin"], variable: "--fonte" });

export const metadata: Metadata = {
  title: "Júlia, seu presente de 2 anos",
  description: "Um voucher para você.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={fonte.variable}>
      <body>{children}</body>
    </html>
  );
}
