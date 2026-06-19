"use client";

import { useState, useEffect } from "react";
import AuthGuard from "@/components/AuthGuard";
import AdminHeader from "@/components/AdminHeader";

interface Stats {
  today: { total_sales: number; total_orders: number };
  todayTopItems: { menu_item_name: string; menu_item_category: string; total_qty: number; total_revenue: number }[];
  allTime: { total_sales: number; total_orders: number };
  allTimeTopItems: { menu_item_name: string; menu_item_category: string; total_qty: number; total_revenue: number }[];
}

export default function AdminPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((res) => res.json())
      .then(setStats);
  }, []);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-coffee-50">
        <AdminHeader />

        <main className="max-w-6xl mx-auto p-6">
          <h2 className="text-2xl font-bold text-coffee-800 mb-6">แดชบอร์ด</h2>

          {!stats ? (
            <div className="text-center py-12 text-coffee-400">กำลังโหลด...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="card">
                  <h3 className="text-sm font-medium text-coffee-500 mb-1">ยอดขายวันนี้</h3>
                  <p className="text-3xl font-bold text-coffee-700">฿{stats.today.total_sales.toLocaleString()}</p>
                  <p className="text-sm text-coffee-400 mt-1">{stats.today.total_orders} ออเดอร์</p>
                </div>
                <div className="card">
                  <h3 className="text-sm font-medium text-coffee-500 mb-1">ยอดขายทั้งหมด</h3>
                  <p className="text-3xl font-bold text-coffee-700">฿{stats.allTime.total_sales.toLocaleString()}</p>
                  <p className="text-sm text-coffee-400 mt-1">{stats.allTime.total_orders} ออเดอร์</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                  <h3 className="font-bold text-coffee-800 mb-4 flex items-center gap-2">
                    🏆 เมนูขายดีวันนี้
                  </h3>
                  {stats.todayTopItems.length === 0 ? (
                    <p className="text-coffee-400 text-center py-4">ยังไม่มีการขายวันนี้</p>
                  ) : (
                    <div className="space-y-3">
                      {stats.todayTopItems.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-coffee-50 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "📦"}</span>
                            <div>
                              <p className="font-medium text-coffee-800">{item.menu_item_name}</p>
                              <p className="text-xs text-coffee-400">
                                {item.menu_item_category === "hot" ? "ร้อน" : "เย็น"} · {item.total_qty} แก้ว
                              </p>
                            </div>
                          </div>
                          <p className="font-bold text-coffee-600">฿{item.total_revenue}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="card">
                  <h3 className="font-bold text-coffee-800 mb-4 flex items-center gap-2">
                    🌟 เมนูขายดีตลอดกาล
                  </h3>
                  {stats.allTimeTopItems.length === 0 ? (
                    <p className="text-coffee-400 text-center py-4">ยังไม่มีข้อมูลการขาย</p>
                  ) : (
                    <div className="space-y-3">
                      {stats.allTimeTopItems.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-coffee-50 rounded-lg p-3">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "📦"}</span>
                            <div>
                              <p className="font-medium text-coffee-800">{item.menu_item_name}</p>
                              <p className="text-xs text-coffee-400">
                                {item.menu_item_category === "hot" ? "ร้อน" : "เย็น"} · {item.total_qty} แก้ว
                              </p>
                            </div>
                          </div>
                          <p className="font-bold text-coffee-600">฿{item.total_revenue}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </AuthGuard>
  );
}
