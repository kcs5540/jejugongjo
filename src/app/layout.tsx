import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { SITE_CONFIG } from "@/config/siteConfig";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.seo.url),
  title: SITE_CONFIG.seo.title,
  description: SITE_CONFIG.seo.description,
  keywords: [
    "제주공조",
    "(주)제주공조",
    "제주 히트펌프",
    "제주 난방전기화 지원사업",
    "제주 가온하우스",
    "제주 농업용 히트펌프",
    "감귤하우스 히트펌프",
    "LG전자 공식시스템전문점",
    "LG 일체형 시스템보일러",
    "소상공인 에너지효율향상 지원사업",
    "제주 단독주택 히트펌프",
    "제주 숙박업소 히트펌프",
  ],
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    url: SITE_CONFIG.seo.url,
    siteName: SITE_CONFIG.company.name,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/images/jeju_house_hp.jpg",
        width: 1408,
        height: 768,
        alt: "(주)제주공조 LG전자 공식시스템전문점 제주 히트펌프 · 가온하우스 시공",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: ["/images/jeju_house_hp.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.company.name,
    description: SITE_CONFIG.seo.description,
    foundingDate: `${SITE_CONFIG.company.foundedYear}-05-01`,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "제주시 연삼로 92",
      addressRegion: "제주특별자치도",
      addressCountry: "KR",
    },
  };

  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
