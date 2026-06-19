"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { href: "/admin", label: "📊 แดชบอร์ด", match: "/admin" },
  { href: "/admin/menu", label: "📋 จัดการเมนู", match: "/admin/menu" },
  { href: "/admin/history", label: "📊 ประวัติการขาย", match: "/admin/history" },
];

export default function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    router.push("/admin/login");
  };

  return (
    <header className="bg-coffee-700 text-white shadow-lg sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <Link href="/sale" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <span className="text-2xl">☕</span>
            <div>
              <h1 className="text-lg font-bold leading-tight">Coffee POS</h1>
              <p className="text-coffee-200 text-xs">แผงควบคุมแอดมิน</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/sale"
              className="bg-coffee-600 hover:bg-coffee-500 px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              🛒 หน้าขาย
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600/80 hover:bg-red-500 px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              ออกจากระบบ
            </button>
          </div>
        </div>

        <nav className="flex gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-white/20 font-medium"
                    : "hover:bg-white/10 text-coffee-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
