import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  const result = await db.execute(
    `SELECT s.*, GROUP_CONCAT(si.menu_item_name || ' x' || si.quantity) as items
     FROM sales s
     LEFT JOIN sale_items si ON s.id = si.sale_id
     GROUP BY s.id
     ORDER BY s.created_at DESC`
  );
  return NextResponse.json(result.rows);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, total_amount, payment_amount, change_amount } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "ไม่มีรายการในตะกร้า" }, { status: 400 });
    }

    const saleResult = await db.execute({
      sql: "INSERT INTO sales (total_amount, payment_amount, change_amount) VALUES (?, ?, ?)",
      args: [total_amount, payment_amount, change_amount],
    });

    const saleId = Number(saleResult.lastInsertRowid);

    for (const item of items) {
      await db.execute({
        sql: "INSERT INTO sale_items (sale_id, menu_item_id, menu_item_name, menu_item_category, quantity, price, subtotal) VALUES (?, ?, ?, ?, ?, ?, ?)",
        args: [
          saleId,
          item.menu_item_id,
          item.menu_item_name,
          item.menu_item_category,
          item.quantity,
          item.price,
          item.subtotal,
        ],
      });
    }

    const sale = await db.execute({
      sql: "SELECT * FROM sales WHERE id = ?",
      args: [saleId],
    });

    const saleItems = await db.execute({
      sql: "SELECT * FROM sale_items WHERE sale_id = ?",
      args: [saleId],
    });

    return NextResponse.json({ sale: sale.rows[0], items: saleItems.rows }, { status: 201 });
  } catch (error) {
    console.error("Sales POST error:", error);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดในการบันทึกการขาย" },
      { status: 500 }
    );
  }
}
