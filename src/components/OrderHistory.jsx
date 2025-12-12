import React, { useState } from "react";


export default function OrderHistory() {
  const [chatOpen, setChatOpen] = useState(false);   // 👈 FIX ADDED HERE

  const history = [
    {
      id: 1,
      pair: "SOL/USDT",
      side: "롱",
      entry: 178,
      exit: 185,
      pnl: "+35.00 USDT",
      time: "2025-11-25 14:23",
    },
    {
      id: 2,
      pair: "XRP/USDT",
      side: "숏",
      entry: 0.624,
      exit: 0.637,
      pnl: "-6.20 USDT",
      time: "2025-11-24 19:10",
    },
  ];

  return (
    <>   
      <div className="bg-card border border-border rounded-xl p-4 text-xs w-full">

        <h3 className="text-foreground font-semibold mb-3 text-sm">
          주문 기록
        </h3>

        {/* Header */}
        <div className="grid grid-cols-3 text-muted-foreground pb-2 border-b border-border">
          <span>페어</span>
          <span className="text-center">포지션</span>
          <span className="text-right">손익 (PNL)</span>
        </div>

        {/* Rows */}
        <div className="mt-2 space-y-2">
          {history.map((o) => (
            <div
              key={o.id}
              className="grid grid-cols-3 items-center py-2 border-b border-border/40"
            >
              <div>
                <span className="text-foreground">{o.pair}</span>
                <p className="text-[10px] text-muted-foreground">{o.time}</p>
              </div>

              <span
                className={`text-center font-medium ${
                  o.side === "롱" ? "text-success" : "text-destructive"
                }`}
              >
                {o.side}
              </span>

              <span
                className={`text-right font-semibold ${
                  o.pnl.startsWith("+")
                    ? "text-success"
                    : "text-destructive"
                }`}
              >
                {o.pnl}
              </span>
            </div>
          ))}
        </div>
      </div>

   
    </>
  );
}
