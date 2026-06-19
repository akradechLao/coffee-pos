"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isAuthed] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("admin_auth") === "true";
  });
  const router = useRouter();

  useEffect(() => {
    if (isAuthed) {
      router.replace("/admin");
    }
  }, [isAuthed, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      localStorage.setItem("admin_auth", "true");
      router.push("/admin");
    } else {
      setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  if (isAuthed) return null;

  return (
    <div className="min-h-screen bg-coffee-50 flex items-center justify-center">
      <div className="card w-full max-w-sm animate-slide-up">
        <div className="text-center mb-6">
          <Link href="/sale" className="inline-block mb-3">
            <span className="text-5xl">☕</span>
          </Link>
          <h1 className="text-2xl font-bold text-coffee-800">เข้าสู่ระบบแอดมิน</h1>
          <p className="text-coffee-500 text-sm mt-1">กรอกชื่อผู้ใช้และรหัสผ่าน</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-coffee-700 mb-1">ชื่อผู้ใช้</label>
            <input
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(""); }}
              placeholder="admin"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-coffee-700 mb-1">รหัสผ่าน</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="••••"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center bg-red-50 rounded-lg p-2">{error}</p>
          )}

          <button type="submit" className="btn-primary w-full text-lg">
            เข้าสู่ระบบ
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link href="/sale" className="text-sm text-coffee-400 hover:text-coffee-600 transition-colors">
            ← กลับไปหน้าขาย
          </Link>
        </div>
      </div>
    </div>
  );
}
