import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/siteSettings";
import { resolveSiteBaseUrl } from "@/lib/siteUrl";

// 검색엔진에게 둘러봐도 되는 곳을 알려주는 파일(/robots.txt)입니다.
// 관리자 화면(/admin)은 여기서 막지 않고, 화면 안의 noindex 표시로 검색에서 뺍니다(app/admin/layout.tsx).
// 여기서 막아버리면 검색엔진이 noindex 표시를 읽지 못해, 오히려 주소만 검색에 남을 수 있기 때문입니다.
export const revalidate = 3600;

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSiteSettings();
  const base = resolveSiteBaseUrl(settings.site_base_url);
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${base}/sitemap.xml`,
  };
}
