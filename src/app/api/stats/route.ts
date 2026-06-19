import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const todaySalesResult = await db.execute({
    sql: `SELECT COALESCE(SUM(total_amount), 0) as total_sales, COUNT(*) as total_orders
          FROM sales WHERE DATE(created_at) = ?`,
    args: [today],
  });
  const todaySales = todaySalesResult.rows[0] as unknown as { total_sales: number; total_orders: number };

  const topItemsResult = await db.execute({
    sql: `SELECT si.menu_item_name, si.menu_item_category, SUM(si.quantity) as total_qty, SUM(si.subtotal) as total_revenue
          FROM sale_items si
          JOIN sales s ON si.sale_id = s.id
          WHERE DATE(s.created_at) = ?
          GROUP BY si.menu_item_name, si.menu_item_category
          ORDER BY total_qty DESC
          LIMIT 10`,
    args: [today],
  });

  const allTimeSalesResult = await db.execute(
    "SELECT COALESCE(SUM(total_amount), 0) as total_sales, COUNT(*) as total_orders FROM sales"
  );
  const allTimeSales = allTimeSalesResult.rows[0] as unknown as { total_sales: number; total_orders: number };

  const topAllTimeResult = await db.execute(
    `SELECT si.menu_item_name, si.menu_item_category, SUM(si.quantity) as total_qty, SUM(si.subtotal) as total_revenue
     FROM sale_items si
     GROUP BY si.menu_item_name, si.menu_item_category
     ORDER BY total_qty DESC
     LIMIT 5`
  );

  return NextResponse.json({
    today: todaySales,
    todayTopItems: topItemsResult.rows,
    allTime: allTimeSales,
    allTimeTopItems: topAllTimeResult.rows,
  });
}
