"use client";

import { useState, useEffect, useCallback } from "react";
import AuthGuard from "@/components/AuthGuard";
import AdminHeader from "@/components/AdminHeader";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string;
  is_available: number;
}

export default function MenuManagementPage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState({ name: "", category: "hot", price: "", emoji: "☕" });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const res = await fetch("/api/menu");
      const data = await res.json();
      if (!cancelled) setMenuItems(data);
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const refetchMenu = useCallback(async () => {
    const res = await fetch("/api/menu");
    setMenuItems(await res.json());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const body = { ...form, price: parseFloat(form.price) };

    let res;
    if (editItem) {
      res = await fetch(`/api/menu/${editItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, is_available: editItem.is_available }),
      });
    } else {
      res = await fetch("/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    }

    if (!res.ok) {
      const data = await res.json();
      setFormError(data.error || "เกิดข้อผิดพลาด");
      return;
    }

    setForm({ name: "", category: "hot", price: "", emoji: "☕" });
    setEditItem(null);
    setShowForm(false);
    refetchMenu();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบเมนูนี้จริงหรือไม่?")) return;
    await fetch(`/api/menu/${id}`, { method: "DELETE" });
    refetchMenu();
  };

  const startEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({ name: item.name, category: item.category, price: item.price.toString(), emoji: item.emoji });
    setShowForm(true);
  };

  const toggleAvailability = async (item: MenuItem) => {
    await fetch(`/api/menu/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...item, is_available: item.is_available ? 0 : 1 }),
    });
    refetchMenu();
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-coffee-50">
        <AdminHeader />

        <main className="max-w-6xl mx-auto p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-coffee-800">รายการเมนูทั้งหมด ({menuItems.length})</h2>
            <button
              onClick={() => { setShowForm(true); setEditItem(null); setForm({ name: "", category: "hot", price: "", emoji: "☕" }); setFormError(""); }}
              className="btn-primary"
            >
              ➕ เพิ่มเมนูใหม่
            </button>
          </div>

          {showForm && (
            <div className="card mb-6 animate-slide-up">
              <h3 className="font-bold text-coffee-800 mb-4">{editItem ? "แก้ไขเมนู" : "เพิ่มเมนูใหม่"}</h3>
              {formError && (
                <p className="text-red-500 text-sm bg-red-50 rounded-lg p-2 mb-4">{formError}</p>
              )}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">ชื่อเมนู</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => { setForm({ ...form, name: e.target.value }); setFormError(""); }}
                    placeholder="เช่น เอสเพรสโซ่"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">ประเภท</label>
                  <select
                    value={form.category}
                    onChange={(e) => { setForm({ ...form, category: e.target.value }); setFormError(""); }}
                  >
                    <option value="hot">ร้อน</option>
                    <option value="cold">เย็น</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">ราคา (บาท)</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-coffee-700 mb-1">อิโมจิ</label>
                  <input
                    type="text"
                    value={form.emoji}
                    onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                  />
                </div>
                <div className="md:col-span-4 flex gap-2">
                  <button type="submit" className="btn-primary">
                    {editItem ? "💾 บันทึกการแก้ไข" : "➕ เพิ่มเมนู"}
                  </button>
                  <button type="button" onClick={() => { setShowForm(false); setEditItem(null); setFormError(""); }} className="btn-secondary">
                    ยกเลิก
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item) => (
              <div key={item.id} className={`card ${!item.is_available ? "opacity-50" : ""}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.emoji}</span>
                    <div>
                      <h3 className="font-bold text-coffee-800">{item.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${item.category === "hot" ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"}`}>
                        {item.category === "hot" ? "ร้อน" : "เย็น"}
                      </span>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-coffee-600">฿{item.price}</p>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-coffee-100">
                  <button onClick={() => startEdit(item)} className="btn-secondary text-sm flex-1">
                    ✏️ แก้ไข
                  </button>
                  <button onClick={() => toggleAvailability(item)} className="btn-secondary text-sm flex-1">
                    {item.is_available ? "⏸️ ปิดการขาย" : "▶️ เปิดการขาย"}
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="btn-danger text-sm">
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
