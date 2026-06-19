import { createClient } from "@libsql/client";
import { config } from "dotenv";
import path from "path";

config({ path: path.resolve(process.cwd(), ".env.local") });

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function setup() {
  console.log("กำลังสร้างตาราง...");

  await client.executeMultiple(`
    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('hot', 'cold')),
      price REAL NOT NULL,
      emoji TEXT DEFAULT '☕',
      is_available INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now', 'localtime')),
      UNIQUE(name, category)
    );

    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      total_amount REAL NOT NULL,
      payment_amount REAL NOT NULL,
      change_amount REAL NOT NULL,
      created_at TEXT DEFAULT (datetime('now', 'localtime'))
    );

    CREATE TABLE IF NOT EXISTS sale_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sale_id INTEGER NOT NULL,
      menu_item_id INTEGER NOT NULL,
      menu_item_name TEXT NOT NULL,
      menu_item_category TEXT NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      price REAL NOT NULL,
      subtotal REAL NOT NULL,
      FOREIGN KEY (sale_id) REFERENCES sales(id),
      FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
    );
  `);

  console.log("ตารางพร้อมแล้ว กำลังเพิ่มเมนูตัวอย่าง...");

  const existing = await client.execute("SELECT COUNT(*) as count FROM menu_items");
  const count = (existing.rows[0] as unknown as { count: number }).count;

  if (count === 0) {
    const menuItems = [
      ["เอสเพรสโซ่", "hot", 65, "☕"],
      ["คาปูชิโน่", "hot", 80, "☕"],
      ["ลาเต้", "hot", 75, "🥛"],
      ["อเมริกาโน่", "hot", 60, "☕"],
      ["มอคค่า", "hot", 85, "🍫"],
      ["คาราเมลมัคคิอาโต้", "hot", 90, "🍮"],
      ["มัคคิอาโต้", "hot", 80, "🍮"],
      ["ชาเขียวลาเต้", "hot", 80, "🍵"],
      ["เอสเพรสโซ่", "cold", 75, "🧊"],
      ["คาปูชิโน่", "cold", 90, "🧊"],
      ["ลาเต้", "cold", 85, "🧊"],
      ["อเมริกาโน่", "cold", 70, "🧊"],
      ["มอคค่า", "cold", 95, "🧊"],
      ["คาราเมลมัคคิอาโต้", "cold", 100, "🧊"],
      ["มัคคิอาโต้", "cold", 90, "🧊"],
      ["ชาเขียวลาเต้", "cold", 90, "🧊"],
    ];

    for (const [name, category, price, emoji] of menuItems) {
      await client.execute({
        sql: "INSERT INTO menu_items (name, category, price, emoji) VALUES (?, ?, ?, ?)",
        args: [name, category, price, emoji],
      });
    }

    console.log(`เพิ่มเมนูตัวอย่าง ${menuItems.length} รายการแล้ว`);
  } else {
    console.log(`มีเมนูอยู่แล้ว ${count} รายการ ข้ามการเพิ่มเมนู`);
  }

  console.log("เสร็จเรียบร้อย!");
  client.close();
}

setup().catch(console.error);
