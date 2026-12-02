import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarina Aryal | Flutter Developer",
  description:
    "Flutter Developer building secure enterprise FinTech and ERP mobile apps. Portfolio of Sarina Aryal.",
  openGraph: {
    title: "Sarina Aryal | Flutter Developer",
    description:
      "Secure, scalable Flutter apps: encryption, API integrations, offline-first.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
