import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coffee POS - ระบบขายหน้าร้าน",
  description: "ระบบขายหน้าร้านสำหรับร้านกาแฟ พร้อมจัดการเมนูและดูสถิติการขาย",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="h-full">
      <body className="min-h-full" suppressHydrationWarning>{children}</body>
    </html>
  );
}
