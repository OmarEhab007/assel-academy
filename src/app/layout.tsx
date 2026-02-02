import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "أكاديمية أصيل - تعلم تقنيات المستقبل في مكان واحد",
  description:
    "أكاديمية أصيل الرائدة في المملكة العربية السعودية. معسكرات وبرامج تدريبية احترافية بالشراكة مع المنظمات العالمية الرائدة. تعلم الذكاء الاصطناعي، الحوسبة السحابية، الأمن السيبراني والمزيد.",
  keywords: [
    "أكاديمية أصيل",
    "معسكرات برمجة",
    "تعليم تقني",
    "السعودية",
    "برمجة",
    "ذكاء اصطناعي",
    "أمن سيبراني",
    "حوسبة سحابية",
  ],
  authors: [{ name: "Assel Academy" }],
  openGraph: {
    title: "أكاديمية أصيل - تعلم تقنيات المستقبل في مكان واحد",
    description:
      "أكاديمية أصيل الرائدة في المملكة العربية السعودية. معسكرات وبرامج تدريبية احترافية.",
    type: "website",
    locale: "ar_SA",
    siteName: "أكاديمية أصيل",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "أكاديمية أصيل",
      },
    ],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
