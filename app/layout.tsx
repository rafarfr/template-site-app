import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nome do Cliente",
  description: "Descrição do negócio do cliente, definida na Fase 1 (briefing).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-white font-[var(--font-body)] text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
