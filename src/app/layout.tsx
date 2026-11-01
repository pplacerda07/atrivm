import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import { SITE_URL } from "./site";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-main",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const TITULO = "ATRIVM UFMS | Espaço Interdisciplinar de Estudos da Antiguidade";
const DESCRICAO =
  "Laboratório de Estudos Interdisciplinares e Grupo de Pesquisa ATRIVM, vinculado à UFMS/FACH. Arqueologia, Numismática, Humanidades Digitais e Estudos da Antiguidade.";

export const metadata: Metadata = {
  // Sem metadataBase, link do site colado no WhatsApp ou no Instagram
  // — que e por onde o laboratorio divulga — vai sem titulo e sem imagem.
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITULO,
    template: "%s | ATRIVM UFMS",
  },
  description: DESCRICAO,
  keywords: [
    "ATRIVM",
    "UFMS",
    "Antiguidade",
    "Numismática",
    "Arqueologia",
    "Humanidades Digitais",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "ATRIVM UFMS",
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: "/icon.png", width: 512, height: 512, alt: "Brasão do laboratório ATRIVM / UFMS" }],
  },
  twitter: {
    card: "summary",
    title: TITULO,
    description: DESCRICAO,
    images: ["/icon.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
