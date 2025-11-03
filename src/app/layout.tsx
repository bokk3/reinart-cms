import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reinart - Custom Woodwork & Metalwork",
  description: "Portfolio of custom woodwork and metalwork artisan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}