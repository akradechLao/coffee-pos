"use client";

interface ReceiptItem {
  menu_item_name: string;
  menu_item_category: string;
  quantity: number;
  price: number;
  subtotal: number;
}

interface ReceiptProps {
  sale: {
    id: number;
    total_amount: number;
    payment_amount: number;
    change_amount: number;
    created_at: string;
  };
  items: ReceiptItem[];
  onNewSale: () => void;
}

export default function Receipt({ sale, items, onNewSale }: ReceiptProps) {
  const formatDateTime = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleString("th-TH", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content animate-slide-up max-w-md">
        <div className="text-center mb-4">
          <div className="text-5xl mb-2">✅</div>
          <h2 className="text-2xl font-bold text-coffee-800">ชำระเงินสำเร็จ!</h2>
        </div>

        <div className="bg-coffee-50 rounded-xl p-4 mb-4 border-2 border-dashed border-coffee-200">
          <div className="text-center mb-3 border-b border-coffee-200 pb-3">
            <p className="text-lg font-bold text-coffee-800">☕ Coffee POS</p>
            <p className="text-xs text-coffee-500">ใบเสร็จรับเงิน</p>
            <p className="text-xs text-coffee-400">{formatDateTime(sale.created_at)}</p>
            <p className="text-xs text-coffee-400">ใบเสร็จ #{sale.id}</p>
          </div>

          <div className="space-y-2 mb-3">
            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <div>
                  <span className="text-coffee-700">
                    {item.menu_item_name} ({item.menu_item_category === "hot" ? "ร้อน" : "เย็น"})
                  </span>
                  <span className="text-coffee-400"> x{item.quantity}</span>
                </div>
                <span className="font-medium text-coffee-700">฿{item.subtotal}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-coffee-200 pt-3 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-coffee-500">รวมทั้งหมด</span>
              <span className="font-bold text-coffee-800">฿{sale.total_amount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-coffee-500">เงินที่รับ</span>
              <span className="text-coffee-700">฿{sale.payment_amount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-coffee-500">เงินทอน</span>
              <span className="text-coffee-700">฿{sale.change_amount}</span>
            </div>
          </div>
        </div>

        <button onClick={onNewSale} className="btn-primary w-full text-lg">
          🛒 ขายใหม่
        </button>
      </div>
    </div>
  );
}
