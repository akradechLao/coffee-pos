"use client";

import { useState, useEffect } from "react";
import AuthGuard from "@/components/AuthGuard";
import AdminHeader from "@/components/AdminHeader";

interface Sale {
  id: number;
  total_amount: number;
  payment_amount: number;
  change_amount: number;
  created_at: string;
  items: string;
}

export default function HistoryPage() {
  const [sales, setSales] = useState<Sale[]>([]);

  useEffect(() => {
    fetch("/api/sales")
      .then((res) => res.json())
      .then(setSales);
  }, []);

  const formatDateTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleString("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-coffee-50">
        <AdminHeader />

        <main className="max-w-6xl mx-auto p-6">
          <h2 className="text-2xl font-bold text-coffee-800 mb-6">ประวัติการขาย ({sales.length} รายการ)</h2>

          {sales.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-coffee-400">ยังไม่มีประวัติการขาย</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sales.map((sale) => (
                <div key={sale.id} className="card">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-coffee-100 w-12 h-12 rounded-xl flex items-center justify-center">
                        <span className="text-lg font-bold text-coffee-600">#{sale.id}</span>
                      </div>
                      <div>
                        <p className="text-sm text-coffee-400">{formatDateTime(sale.created_at)}</p>
                        <p className="text-sm text-coffee-600 mt-1 max-w-md truncate">
                          {sale.items || "ไม่มีรายละเอียด"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-coffee-700">฿{sale.total_amount}</p>
                      <p className="text-xs text-coffee-400">
                        รับ ฿{sale.payment_amount} · ทอน ฿{sale.change_amount}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </AuthGuard>
  );
}
