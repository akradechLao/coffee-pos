"use client";

interface CartItem {
  menu_item_id: number;
  menu_item_name: string;
  menu_item_category: string;
  price: number;
  quantity: number;
  subtotal: number;
}

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemoveItem: (itemId: number) => void;
  onCheckout: () => void;
  total: number;
}

export default function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  total,
}: CartProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-coffee-100 h-full flex flex-col">
      <div className="p-4 bg-coffee-600 text-white rounded-t-2xl">
        <h2 className="text-lg font-bold flex items-center gap-2">
          🛒 ตะกร้าสินค้า
          {items.length > 0 && (
            <span className="bg-white/20 px-2 py-0.5 rounded-full text-sm">
              {items.reduce((sum, i) => sum + i.quantity, 0)} รายการ
            </span>
          )}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 min-h-0">
        {items.length === 0 ? (
          <div className="text-center py-8 text-coffee-400">
            <p className="text-4xl mb-2">🛒</p>
            <p>ยังไม่มีสินค้าในตะกร้า</p>
            <p className="text-sm mt-1">เลือกเมนูกาแฟจากด้านซ้าย</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.menu_item_id}
                className="bg-coffee-50 rounded-xl p-3 animate-slide-up"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-semibold text-coffee-800 text-sm">
                      {item.menu_item_name}
                    </p>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        item.menu_item_category === "hot"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {item.menu_item_category === "hot" ? "ร้อน" : "เย็น"}
                    </span>
                    <p className="text-coffee-500 text-sm mt-1">
                      ฿{item.price} x {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-coffee-700">฿{item.subtotal}</p>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.menu_item_id, item.quantity - 1)
                    }
                    className="w-8 h-8 rounded-lg bg-white border border-coffee-200 text-coffee-600 font-bold hover:bg-coffee-100 transition-colors flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.menu_item_id, item.quantity + 1)
                    }
                    className="w-8 h-8 rounded-lg bg-white border border-coffee-200 text-coffee-600 font-bold hover:bg-coffee-100 transition-colors flex items-center justify-center"
                  >
                    +
                  </button>
                  <button
                    onClick={() => onRemoveItem(item.menu_item_id)}
                    className="ml-auto w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors flex items-center justify-center"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-coffee-100 p-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-coffee-600 font-medium">รวมทั้งหมด</span>
          <span className="text-2xl font-bold text-coffee-800">฿{total}</span>
        </div>
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className="btn-primary w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          💳 ชำระเงิน
        </button>
      </div>
    </div>
  );
}
