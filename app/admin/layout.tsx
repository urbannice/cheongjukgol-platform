import type { Metadata } from "next";

// 관리자 화면(로그인 포함)은 검색 결과에 나오지 않게 합니다.
export const metadata: Metadata = {
  title: "관리자",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
