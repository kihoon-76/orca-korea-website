import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  applicationName: "오르카코리아 ORCA KOREA",
  title: {
    default: "오르카코리아 | ORCA KOREA Bioenergy & Global Trading",
    template: "%s | ORCA KOREA",
  },
  description:
    "오르카코리아(ORCA KOREA)는 폐식용유, 바이오중유, SAF 원료 등 바이오연료 원료와 글로벌 무역을 전문으로 하는 한국 기업입니다.",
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
    "ISCC EU",
    "ISCC CORSIA",
    "bio marine fuel",
    "바이오 선박유",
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
    title: "ORCA KOREA | Sustainable Biofuels & Global Trading",
    description:
      "ORCA KOREA specializes in ISCC-certified biofuel feedstocks, sustainable aviation fuel, bio marine fuel, and global trading.",
    url: "https://www.orca-korea.com",
    siteName: "ORCA KOREA",
    locale: "en_US",
    alternateLocale: ["ko_KR"],
    type: "website",
    images: [
      {
        url: "/hero-bioenergy-port.webp",
        width: 1752,
        height: 931,
        alt: "ORCA KOREA sustainable biofuels and global trading",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ORCA KOREA | Sustainable Biofuels & Global Trading",
    description:
      "ISCC-certified biofuel feedstocks, sustainable aviation fuel, bio marine fuel, and global trading.",
    images: ["/hero-bioenergy-port.webp"],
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
  email: "john@orca-korea.com",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "물금읍 백호1길 9, KM빌딩 305호",
      addressLocality: "양산시",
      addressRegion: "경상남도",
      addressCountry: "KR",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "덕은동 IS BIZ TOWER B동 918호",
      addressLocality: "고양시 덕양구",
      addressRegion: "경기도",
      addressCountry: "KR",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "사북포리",
      addressLocality: "밀양시",
      addressRegion: "경상남도",
      addressCountry: "KR",
    },
  ],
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
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
