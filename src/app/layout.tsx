import type { Metadata } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mutyam Steel Pvt. Ltd. | Strength, Trust, and Engineering Excellence",
  description: "Authorized distributor of premium Tata Steel sections, GI pipes, GP pipes, and MS sections. Partner with Mutyam Steel for industrial strength, reliability, and precision across Telangana and Andhra Pradesh.",
  keywords: ["Mutyam Steel", "Tata Steel", "GI Pipes", "GP Pipes", "Tata Structura", "Tata Wiron", "Steel Distributor Telangana", "Steel Distributor Andhra Pradesh"],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" }
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full bg-brand-navy text-white flex flex-col selection:bg-brand-red selection:text-white">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
