import type { Metadata } from "next";

// 검색(구글·네이버)과 공유 미리보기(카카오톡·SNS)에 쓰이는 이름·설명을 모아둔 파일입니다.
// 명칭이나 설명을 바꿀 때는 이 파일만 고치면 모든 페이지에 반영됩니다.
export const OFFICIAL_NAME = "청죽골마을교육공동체";
export const SUB_NAME = "담양군마을학교연합회";
export const SITE_TITLE = `${OFFICIAL_NAME} | ${SUB_NAME}`;
export const SITE_DESCRIPTION =
  "담양의 마을학교들이 함께 만드는 청죽골마을교육공동체입니다. 마을학교 소개와 체험·교육 활동 기록을 만나보세요.";
export const SITE_KEYWORDS = [
  "청죽골마을교육공동체",
  "담양군마을학교연합회",
  "담양마을학교",
  "담양마을교육",
  "담양체험",
  "담양갈만한곳",
  "담양교육",
  "담양학교",
];

// 사이트 소유확인 값입니다(비밀값이 아니라 모든 방문자에게 보이는 값). 지우면 소유확인이 풀릴 수 있습니다.
// 네이버 서치어드바이저에서 새 값을 받으면 NAVER_SITE_VERIFICATION의 따옴표 안만 바꾸면 됩니다.
export const GOOGLE_SITE_VERIFICATION = "829OCjZXX_4ALY0m0ZC30F2ERr_rsM_NxRtjj6Hs9AM";
export const NAVER_SITE_VERIFICATION = "8e7b7001b54032fa33ca74c2b552f0ef81f1d3e8";

// 페이지 하나의 제목·설명·대표 주소(canonical)·공유 정보를 한 번에 만듭니다.
// title을 비우면 사이트 전체 제목을 쓰고, 넣으면 "{title} | 청죽골마을교육공동체"가 됩니다.
// 그 페이지 폴더에 opengraph-image.tsx가 따로 있으면 hasOwnImage를 true로 넣어주세요.
export function pageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  hasOwnImage = false,
}: {
  title?: string;
  description?: string;
  path: string;
  hasOwnImage?: boolean;
}): Metadata {
  const fullTitle = title ? `${title} | ${OFFICIAL_NAME}` : SITE_TITLE;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: OFFICIAL_NAME,
      url: path,
      title: fullTitle,
      description,
      ...(hasOwnImage
        ? {}
        : { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: OFFICIAL_NAME }] }),
    },
  };
}
