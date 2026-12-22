"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { TOAST_EVENT, showToast } from "@/lib/toast";

export default function ToastHost() {
  const pathname = usePathname();
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function onToast(e: Event) {
      setMessage((e as CustomEvent<string>).detail);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setMessage(null), 3000);
    }
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  // 새로 등록하면 수정 화면으로 옮겨가면서 주소 끝에 ?saved=1이 붙습니다. 그때도 완료 안내를 띄우고 표시는 지웁니다.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("saved") !== "1") return;
    url.searchParams.delete("saved");
    window.history.replaceState(null, "", url.pathname + url.search);
    showToast();
  }, [pathname]);

  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 -translate-x-1/2 bottom-6 z-50 px-5 py-3 rounded-full bg-[var(--color-text)] text-white text-sm shadow-lg"
    >
      ✓ {message}
    </div>
  );
}
