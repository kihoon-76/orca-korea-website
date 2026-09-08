import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  applicationName: "오르카코리아 ORCA KOREA",
  title: {
    default: "오르카코리아 | ORCA KOREA Bioenergy & Global Trading",
    template: "%s | ORCA KOREA",
  },
  description:
    "오르카코리아(ORCA KOREA)는 바이오에너지, 바이오연료 원료 및 글로벌 무역을 전문으로 하는 한국 기업입니다.",
  keywords: [
    "오르카코리아",
    "오르카 코리아",
    "orcakorea",
    "ORCA KOREA",
    "주식회사 오르카코리아",
    "오르카코리아 바이오중유",
    "오르카코리아 폐식용유",
    "bioenergy trading",
    "biofuel feedstock",
    "used cooking oil",
    "UCO",
    "bio heavy oil",
    "SAF feedstock",
    "PFAD",
    "CNSL",
    "global trading Korea",
  ],
  metadataBase: new URL("https://www.orca-korea.com"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "naver-site-verification": "2827ec15b55765581527f3384a64d09fdd3b0ff5",
    },
  },
  openGraph: {
    title: "오르카코리아 | ORCA KOREA",
    description:
      "한국의 바이오에너지 원료 및 글로벌 무역 전문기업 오르카코리아입니다.",
    url: "https://www.orca-korea.com",
    siteName: "ORCA KOREA",
    locale: "ko_KR",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "주식회사 오르카코리아",
  alternateName: ["오르카코리아", "ORCA KOREA", "ORCAKOREA"],
  url: "https://www.orca-korea.com",
  logo: "https://www.orca-korea.com/orca-logo.png",
  description:
    "한국의 바이오에너지, 바이오연료 원료 및 글로벌 무역 전문기업",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationStructuredData),
          }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
