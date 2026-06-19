"use client";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string;
  is_available: number;
}

interface MenuCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAddToCart }: MenuCardProps) {
  const isHot = item.category === "hot";

  return (
    <button
      onClick={() => onAddToCart(item)}
      className="card hover:shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-1 text-left group relative overflow-hidden"
    >
      <div
        className={`absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-10 ${
          isHot ? "bg-orange-500" : "bg-blue-400"
        }`}
      />
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-3xl mb-2">{item.emoji}</div>
          <h3 className="font-bold text-coffee-800 text-sm leading-tight">{item.name}</h3>
          <span
            className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
              isHot
                ? "bg-orange-100 text-orange-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {isHot ? "ร้อน" : "เย็น"}
          </span>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-coffee-600">฿{item.price}</p>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-coffee-100 text-center">
        <span className="text-xs text-coffee-400 group-hover:text-coffee-600 transition-colors">
          กดเพื่อเพิ่มลงตะกร้า
        </span>
      </div>
    </button>
  );
}
