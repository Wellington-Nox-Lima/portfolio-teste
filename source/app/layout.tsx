import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wellington Lima | Desenvolvedor .NET full stack",
  description: "Portfólio de Wellington Lima: desenvolvimento .NET, dados e automação para sistemas de gestão.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" data-type="service"><head><meta name="page-type" content="service" /><meta name="site-kind" content="other" /></head><body>{children}</body></html>;
}
