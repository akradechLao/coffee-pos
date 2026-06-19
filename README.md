# Coffee POS - ระบบขายหน้าร้านสำหรับร้านกาแฟ

ระบบ POS (Point of Sale) สำหรับร้านกาแฟ สร้างด้วย Next.js + Turso (SQLite on Cloud) + Tailwind CSS

## ฟีเจอร์

### หน้าขายหน้าร้าน (พนักงาน)
- แสดงเมนูกาแฟเป็นการ์ด กดเลือกเพิ่มลงตะกร้าได้เลย
- มีปุ่มกรองเมนู ร้อน / เย็น / ทั้งหมด
- ตะกร้าสินค้า เพิ่ม-ลด-ลบรายการได้
- คิดยอดรวมอัตโนมัติ
- กดชำระเงิน ใส่จำนวนเงินที่รับมา ระบบคำนวณเงินทอนให้
- มีปุ่มเงินรวดเร็ว (ยอดพอดี, 50, 100 บาท)
- ชำระเสร็จแสดงใบเสร็จ และบันทึกลง database

### หน้าแอดมิน (เจ้าของร้าน) - ต้อง login
- แดชบอร์ดดูยอดขายวันนี้ และยอดขายทั้งหมด
- ดูเมนูขายดีวันนี้ (เรียงตามจำนวนที่ขาย)
- ดูเมนูขายดีตลอดกาล
- จัดการเมนู (เพิ่ม/แก้ไข/ลบ) ป้องกันชื่อเมนูซ้ำ
- เปิด-ปิดการขายเมนูได้
- ดูประวัติการขายทั้งหมด

### เมนูตัวอย่าง (16 รายการ = 8 เมนู x ร้อน/เย็น)
| เมนู | ร้อน | เย็น |
|------|------|------|
| เอสเพรสโซ่ | ฿65 | ฿75 |
| คาปูชิโน่ | ฿80 | ฿90 |
| ลาเต้ | ฿75 | ฿85 |
| อเมริกาโน่ | ฿60 | ฿70 |
| มอคค่า | ฿85 | ฿95 |
| คาราเมลมัคคิอาโต้ | ฿90 | ฿100 |
| มัคคิอาโต้ | ฿80 | ฿90 |
| ชาเขียวลาเต้ | ฿80 | ฿90 |

---

## วิธีรันบนเครื่อง (Local)

### ขั้นตอนที่ 1: ตรวจสอบ Node.js

```bash
node --version
```
ต้องใช้เวอร์ชัน 18 ขึ้นไป ถ้ายังไม่มี ดาวน์โหลดจาก https://nodejs.org

### ขั้นตอนที่ 2: เข้าโฟลเดอร์โปรเจค แล้วติดตั้ง dependencies

```bash
cd pos-coffee
npm install
```

### ขั้นตอนที่ 3: สร้าง Turso Database (ฟรี)

1. ไปที่ https://turso.tech แล้วสมัครสมาชิก (ใช้ GitHub login ได้)
2. ติดตั้ง Turso CLI:
   ```bash
   # Mac/Linux
   curl -sSfL https://get.tur.so/install.sh | bash

   # Windows (ใช้ PowerShell)
   irm https://get.tur.so/install.sh | iex
   ```
3. Login:
   ```bash
   turso auth login
   ```
4. สร้าง database:
   ```bash
   turso db create coffee-pos
   ```
5. ดึง URL:
   ```bash
   turso db show coffee-pos --url
   ```
6. สร้าง auth token:
   ```bash
   turso db tokens create coffee-pos
   ```

### ขั้นตอนที่ 4: ตั้งค่า Environment Variables

แก้ไขไฟล์ `.env.local` ใส่ค่าจาก Turso:

```
TURSO_DATABASE_URL=libsql://coffee-pos-ชื่อorgของคุณ.turso.io
TURSO_AUTH_TOKEN=eyJhbGciOiJFZERTQ...(token ที่ได้จากขั้นตอน 6)
```

### ขั้นตอนที่ 5: สร้างตาราง + เมนูตัวอย่าง

```bash
npm run db:setup
```

### ขั้นตอนที่ 6: รันเซิร์ฟเวอร์

```bash
npm run dev
```

เปิด browser ไปที่ http://localhost:3000

- **หน้าขาย**: http://localhost:3000
- **หน้าแอดมิน**: http://localhost:3000/admin/login (admin / 1234)

---

## วิธี Deploy ขึ้น Vercel

### ขั้นตอนที่ 1: Push โค้ขึ้น GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/ชื่อuser/ชื่อrepo.git
git push -u origin main
```

### ขั้นตอนที่ 2: Deploy บน Vercel

1. ไปที่ https://vercel.com แล้ว Login ด้วย GitHub
2. กด **Add New... > Project**
3. เลือก repository ที่เพิ่ง push
4. Vercel จะ detect ว่าเป็น Next.js อัตโนมัติ
5. กด **Environment Variables** แล้วใส่:
   | Name | Value |
   |------|-------|
   | `TURSO_DATABASE_URL` | libsql://coffee-pos-ชื่อorg.turso.io |
   | `TURSO_AUTH_TOKEN` | eyJhbGciOi...(token จาก Turso) |
6. กด **Deploy**

### ขั้นตอนที่ 3: Setup Database บน Vercel

หลัง deploy เสร็จ รัน setup script ผ่าน Turso CLI:

```bash
TURSO_DATABASE_URL="libsql://coffee-pos-ชื่อorg.turso.io" \
TURSO_AUTH_TOKEN="token" \
npx tsx src/lib/db-setup.ts
```

หรือใช้ Turso shell สร้างตาราง + seed ข้อมูลเอง

### ขั้นตอนที่ 4: เปิดเว็บ

จะได้ URL ประมาณ `https://coffee-pos.vercel.app` ใช้งานได้เลย!

---

## โครงสร้างไฟล์

```
pos-coffee/
├── src/
│   ├── app/
│   │   ├── page.tsx              # หน้าแรก redirect ไปหน้าขาย
│   │   ├── layout.tsx            # Layout หลัก
│   │   ├── globals.css           # สี + ธีมร้านกาแฟ
│   │   ├── sale/page.tsx         # หน้าขายหน้าร้าน
│   │   ├── admin/
│   │   │   ├── page.tsx          # แดชบอร์ดแอดมิน
│   │   │   ├── login/page.tsx    # หน้า login
│   │   │   ├── menu/page.tsx     # จัดการเมนู
│   │   │   └── history/page.tsx  # ประวัติการขาย
│   │   └── api/
│   │       ├── menu/route.ts     # API เมนู (GET, POST)
│   │       ├── menu/[id]/        # API เมนู (PUT, DELETE)
│   │       ├── sales/route.ts    # API การขาย
│   │       └── stats/route.ts    # API สถิติ
│   ├── components/
│   │   ├── MenuCard.tsx          # การ์ดเมนูกาแฟ
│   │   ├── Cart.tsx              # ตะกร้าสินค้า
│   │   ├── PaymentModal.tsx      # หน้าจอชำระเงิน
│   │   ├── Receipt.tsx           # ใบเสร็จรับเงิน
│   │   ├── AuthGuard.tsx         # ป้องกันหน้าแอดมิน
│   │   └── AdminHeader.tsx       # Header แอดมิน
│   └── lib/
│       ├── db.ts                 # Database client (Turso)
│       └── db-setup.ts           # Script สร้างตาราง + seed
├── .env.local                    # Environment variables (ไม่ commit)
├── .gitignore
└── package.json
```

## Technology Stack

- **Frontend**: Next.js 16 + React 19 + Tailwind CSS 4
- **Backend**: Next.js API Routes
- **Database**: Turso (SQLite on Cloud) ผ่าน @libsql/client
- **Deploy**: Vercel
- **Language**: TypeScript
"# coffee-pos" 
