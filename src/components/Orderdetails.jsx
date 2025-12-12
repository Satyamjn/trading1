import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const mockOrder = {
  id: "ORD-20251126-001",
  symbol: "BTC/USDT",
  side: "롱",
  leverage: 10,
  entryPrice: 48250.12,
  markPrice: 48900.45,
  size: 0.25,
  margin: 1206.25,
  fee: 2.5,
  pnl: (48900.45 - 48250.12) * 0.25,
  status: "오픈",
  openedAt: "2025-11-25T14:35:00Z",
};

function format(n) {
  if (n === null || n === undefined) return "-";
  return Number(n).toLocaleString();
}

export default function OrderDetails() {
  const navigate = useNavigate();
  const [order] = useState(mockOrder);

  const gridItem = (title, value, color = "text-white") => (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-md flex flex-col">
      <span className="text-sm text-gray-400">{title}</span>
      <span className={`text-xl font-semibold mt-2 ${color}`}>{value}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#080D11] text-white p-6 flex justify-center">
      <div className="w-full max-w-5xl">

        {/* Page Title */}
        <h1 className="text-3xl font-bold mb-6 tracking-tight">주문 상세 내역</h1>

        {/* 3×3 GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {gridItem("종목", order.symbol)}
          {gridItem("포지션", order.side, "text-[#11C09C]")}
          {gridItem("레버리지", `x${order.leverage}`)}

          {gridItem("진입가", `$${format(order.entryPrice)}`)}
          {gridItem("현재가", `$${format(order.markPrice)}`)}
          {gridItem(
            "손익 (PnL)",
            `$${format(order.pnl.toFixed(2))}`,
            order.pnl >= 0 ? "text-[#11C09C]" : "text-red-400"
          )}

          {gridItem("증거금", `$${format(order.margin)}`)}
          {gridItem("수수료", `$${format(order.fee)}`)}
          {gridItem(
            "상태",
            order.status,
            order.status === "오픈" ? "text-[#11C09C]" : "text-red-400"
          )}

        </div>

        {/* USER HOLDINGS LIST */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">보유 자산 상세</h2>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-md">

            {/* Header */}
            <div className="grid grid-cols-6 text-gray-400 text-sm pb-2 border-b border-white/10">
              <span>코인</span>
              <span className="text-right">수량</span>
              <span className="text-right">매수가</span>
              <span className="text-right">현재가</span>
              <span className="text-right">평가 금액</span>
              <span className="text-right">손익(PnL)</span>
            </div>

            {/* Holdings List */}
            {[
              { coin: "BTC", qty: 0.15, buy: 48000, current: 48900 },
              { coin: "ETH", qty: 1.8, buy: 2480, current: 2555 },
              { coin: "SOL", qty: 40, buy: 168, current: 185 },
            ].map((c, i) => {
              const value = c.qty * c.current;
              const pnl = (c.current - c.buy) * c.qty;
              const pnlColor = pnl >= 0 ? "text-[#11C09C]" : "text-red-400";

              return (
                <div
                  key={i}
                  className="grid grid-cols-6 py-3 text-sm border-b border-white/10"
                >
                  <span className="font-semibold">{c.coin}</span>
                  <span className="text-right">{c.qty}</span>
                  <span className="text-right">${format(c.buy)}</span>
                  <span className="text-right">${format(c.current)}</span>
                  <span className="text-right">${format(value)}</span>
                  <span className={`text-right font-semibold ${pnlColor}`}>
                    {pnl >= 0 ? "+" : "-"}${format(Math.abs(pnl))}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button className="flex-1 py-4 rounded-xl bg-red-500/90 text-white font-semibold hover:opacity-90">
            포지션 종료
          </button>

          <button
            className="flex-1 py-4 rounded-xl bg-[#11C09C] text-black font-semibold hover:bg-[#15d4b2]"
            onClick={() => navigate("/leaderboard")}
          >
            전체 리더보드 보기
          </button>
        </div>

      </div>
    </div>
  );
}
