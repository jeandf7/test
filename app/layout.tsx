import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wake Up Call - Trouve ta voie",
  description: "Un SaaS pour t'aider à trouver ta voie professionnelle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
