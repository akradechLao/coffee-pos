"use client";

import { useState } from "react";

interface PaymentModalProps {
  total: number;
  onConfirm: (paymentAmount: number) => void;
  onCancel: () => void;
}

export default function PaymentModal({
  total,
  onConfirm,
  onCancel,
}: PaymentModalProps) {
  const [paymentAmount, setPaymentAmount] = useState<string>("");
  const amount = parseFloat(paymentAmount) || 0;
  const change = amount - total;
  const isValid = amount >= total;

  const quickAmounts = [...new Set([total, Math.ceil(total / 50) * 50, Math.ceil(total / 100) * 100])];

  return (
    <div className="modal-overlay animate-fade-in" onClick={onCancel}>
      <div
        className="modal-content animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">💳</div>
          <h2 className="text-2xl font-bold text-coffee-800">ชำระเงิน</h2>
          <p className="text-coffee-500 mt-1">กรอกจำนวนเงินที่ลูกค้าชำระ</p>
        </div>

        <div className="bg-coffee-50 rounded-xl p-4 mb-4 text-center">
          <p className="text-sm text-coffee-500">ยอดที่ต้องชำระ</p>
          <p className="text-4xl font-bold text-coffee-700">฿{total}</p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-coffee-700 mb-2">
            จำนวนเงินที่รับ
          </label>
          <input
            type="number"
            inputMode="decimal"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(e.target.value)}
            placeholder="0.00"
            min="0"
            step="0.5"
          />
        </div>

        <div className="flex gap-2 mb-4">
          {quickAmounts.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setPaymentAmount(amt.toString())}
              className="btn-secondary flex-1 text-sm"
            >
              ฿{amt}
            </button>
          ))}
        </div>

        {paymentAmount && (
          <div
            className={`rounded-xl p-4 mb-4 text-center ${
              isValid
                ? "bg-green-50 border border-green-200"
                : "bg-red-50 border border-red-200"
            }`}
          >
            <p className="text-sm text-coffee-500">เงินทอน</p>
            <p
              className={`text-3xl font-bold ${
                isValid ? "text-green-600" : "text-red-600"
              }`}
            >
              {isValid ? `฿${change}` : `฿${Math.abs(change)} (ไม่พอ)`}
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className="btn-secondary flex-1">
            ยกเลิก
          </button>
          <button
            type="button"
            onClick={() => onConfirm(amount)}
            disabled={!isValid}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ยืนยันชำระเงิน
          </button>
        </div>
      </div>
    </div>
  );
}
