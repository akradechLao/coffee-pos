"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "authed" | "unauthed">("loading");

  useEffect(() => {
    const isAuthed = localStorage.getItem("admin_auth") === "true";
    if (isAuthed) {
      setStatus("authed");
    } else {
      setStatus("unauthed");
      router.replace("/admin/login");
    }
  }, [router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-coffee-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-3 animate-bounce">☕</div>
          <p className="text-coffee-400">กำลังตรวจสอบ...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthed") return null;

  return <>{children}</>;
}
