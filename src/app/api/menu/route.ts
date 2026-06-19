import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  const result = await db.execute("SELECT * FROM menu_items ORDER BY category, id");
  return NextResponse.json(result.rows);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, category, price, emoji } = body;

  if (!name || !category || !price) {
    return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบทุกช่อง" }, { status: 400 });
  }

  const existing = await db.execute({
    sql: "SELECT id FROM menu_items WHERE name = ? AND category = ?",
    args: [name, category],
  });

  if (existing.rows.length > 0) {
    return NextResponse.json(
      { error: `เมนู"${name}" แบบ${category === "hot" ? "ร้อน" : "เย็น"} มีอยู่แล้ว` },
      { status: 409 }
    );
  }

  const result = await db.execute({
    sql: "INSERT INTO menu_items (name, category, price, emoji) VALUES (?, ?, ?, ?)",
    args: [name, category, price, emoji || "☕"],
  });

  const newItem = await db.execute({
    sql: "SELECT * FROM menu_items WHERE id = ?",
    args: [Number(result.lastInsertRowid)],
  });

  return NextResponse.json(newItem.rows[0], { status: 201 });
}
