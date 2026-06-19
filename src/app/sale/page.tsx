"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import MenuCard from "@/components/MenuCard";
import Cart from "@/components/Cart";
import PaymentModal from "@/components/PaymentModal";
import Receipt from "@/components/Receipt";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string;
  is_available: number;
}

interface CartItem {
  menu_item_id: number;
  menu_item_name: string;
  menu_item_category: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export default function SalePage() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [filter, setFilter] = useState<"all" | "hot" | "cold">("all");
  const [showPayment, setShowPayment] = useState(false);
  const [receipt, setReceipt] = useState<{
    sale: { id: number; total_amount: number; payment_amount: number; change_amount: number; created_at: string };
    items: CartItem[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function fetchMenu() {
      try {
        const res = await fetch("/api/menu");
        const data = await res.json();
        if (!cancelled) {
          setMenuItems(data.filter((item: MenuItem) => item.is_available === 1));
        }
      } catch {
        console.error("Failed to fetch menu");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchMenu();
    return () => { cancelled = true; };
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menu_item_id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.menu_item_id === item.id
            ? { ...c, quantity: c.quantity + 1, subtotal: (c.quantity + 1) * c.price }
            : c
        );
      }
      return [
        ...prev,
        {
          menu_item_id: item.id,
          menu_item_name: item.name,
          menu_item_category: item.category,
          price: item.price,
          quantity: 1,
          subtotal: item.price,
        },
      ];
    });
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((c) => c.menu_item_id !== itemId));
    } else {
      setCart((prev) =>
        prev.map((c) =>
          c.menu_item_id === itemId
            ? { ...c, quantity, subtotal: quantity * c.price }
            : c
        )
      );
    }
  };

  const removeItem = (itemId: number) => {
    setCart((prev) => prev.filter((c) => c.menu_item_id !== itemId));
  };

  const total = cart.reduce((sum, item) => sum + item.subtotal, 0);

  const handleCheckout = async (paymentAmount: number) => {
    try {
      const res = await fetch("/api/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          total_amount: total,
          payment_amount: paymentAmount,
          change_amount: paymentAmount - total,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setReceipt({ sale: data.sale, items: data.items });
        setShowPayment(false);
      } else {
        alert(data.error || "เกิดข้อผิดพลาดในการบันทึกการขาย");
      }
    } catch (error) {
      console.error("Failed to save sale:", error);
      alert("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง");
    }
  };

  const handleNewSale = () => {
    setReceipt(null);
    setCart([]);
  };

  const filteredMenu = menuItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div className="min-h-screen bg-coffee-50">
      <header className="bg-coffee-700 text-white p-4 shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">☕</span>
            <div>
              <h1 className="text-xl font-bold">Coffee POS</h1>
              <p className="text-coffee-200 text-xs">ระบบขายหน้าร้าน</p>
            </div>
          </div>
          <Link
            href="/admin/login"
            className="text-coffee-300 hover:text-white text-xs transition-colors"
            title="เข้าสู่ระบบแอดมิน"
          >
            ⚙️
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 flex gap-4" style={{ height: "calc(100vh - 72px)" }}>
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex gap-2 mb-4">
            {(["all", "hot", "cold"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  filter === f
                    ? "bg-coffee-600 text-white shadow-md"
                    : "bg-white text-coffee-600 hover:bg-coffee-100 border border-coffee-200"
                }`}
              >
                {f === "all" ? "🍽️ ทั้งหมด" : f === "hot" ? "🔥 ร้อน" : "🧊 เย็น"}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-2">
            {loading ? (
              <div className="text-center py-12 text-coffee-400">กำลังโหลดเมนู...</div>
            ) : filteredMenu.length === 0 ? (
              <div className="text-center py-12 text-coffee-400">ไม่มีเมนูในหมวดนี้</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {filteredMenu.map((item) => (
                  <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="w-80 flex-shrink-0">
          <Cart
            items={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onCheckout={() => setShowPayment(true)}
            total={total}
          />
        </div>
      </main>

      {showPayment && (
        <PaymentModal
          total={total}
          onConfirm={handleCheckout}
          onCancel={() => setShowPayment(false)}
        />
      )}

      {receipt && (
        <Receipt
          sale={receipt.sale}
          items={receipt.items}
          onNewSale={handleNewSale}
        />
      )}
    </div>
  );
}
