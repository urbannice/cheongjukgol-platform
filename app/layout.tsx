import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { getSiteSettings } from "@/lib/siteSettings";
import { resolveSiteBaseUrl } from "@/lib/siteUrl";
import {
  GOOGLE_SITE_VERIFICATION,
  NAVER_SITE_VERIFICATION,
  OFFICIAL_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_TITLE,
} from "@/lib/seo";

// 모든 페이지에 공통으로 들어가는 검색·공유 정보입니다. 문구는 lib/seo.ts에서 관리합니다.
// 대표 주소(canonical)는 페이지마다 달라야 하므로 여기가 아니라 각 페이지에서 넣습니다.
// 공유 미리보기 이미지는 같은 폴더의 opengraph-image.tsx가 자동으로 만들어 붙여줍니다.
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: new URL(resolveSiteBaseUrl(settings.site_base_url)),
    title: { default: SITE_TITLE, template: `%s | ${OFFICIAL_NAME}` },
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: OFFICIAL_NAME,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
    },
    verification: {
      google: GOOGLE_SITE_VERIFICATION,
      other: { "naver-site-verification": NAVER_SITE_VERIFICATION },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
