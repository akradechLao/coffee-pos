import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { name, category, price, emoji, is_available } = body;

  if (!name || !category || !price) {
    return NextResponse.json({ error: "กรุณากรอกข้อมูลให้ครบทุกช่อง" }, { status: 400 });
  }

  const existing = await db.execute({
    sql: "SELECT id FROM menu_items WHERE name = ? AND category = ? AND id != ?",
    args: [name, category, id],
  });

  if (existing.rows.length > 0) {
    return NextResponse.json(
      { error: `เมนู"${name}" แบบ${category === "hot" ? "ร้อน" : "เย็น"} มีอยู่แล้ว` },
      { status: 409 }
    );
  }

  await db.execute({
    sql: "UPDATE menu_items SET name = ?, category = ?, price = ?, emoji = ?, is_available = ? WHERE id = ?",
    args: [name, category, price, emoji || "☕", is_available ?? 1, id],
  });

  const updated = await db.execute({
    sql: "SELECT * FROM menu_items WHERE id = ?",
    args: [id],
  });

  return NextResponse.json(updated.rows[0]);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await db.execute({
    sql: "DELETE FROM menu_items WHERE id = ?",
    args: [id],
  });
  return NextResponse.json({ message: "ลบเมนูสำเร็จ" });
}
