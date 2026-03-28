import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Protez Tırnak ve Kalıcı Oje - VelVas Profesyonel",
  description:
    "VelVas Profesyonel - Protez tırnak, kalıcı oje, nail art, makineli manikür ve pedikür hizmetleri. Gebze ve İstanbul.",
  icons: {
    icon: "/seo/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${poppins.variable}`}>
      <body className="min-h-full flex flex-col font-poppins">{children}</body>
    </html>
  );
}
