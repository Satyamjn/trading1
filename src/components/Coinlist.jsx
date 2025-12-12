import React, { useEffect, useState } from "react";
import axios from "axios";

const Coinlist = ({ onCoinUpdate }) => {
  const [coins, setCoins] = useState([]);

  const API_URL = import.meta.env.VITE_SELECTED_COINS_API;
  const WS_URL  = import.meta.env.VITE_SELECTED_COINS_WS;

  // ---------------------------
  // 1️⃣ INITIAL REST LOAD
  // ---------------------------
  useEffect(() => {
    const loadCoins = async () => {
      try {
        const res = await axios.get(API_URL);
        const arr = res?.data?.data;

        if (Array.isArray(arr)) {
          setCoins(arr);
        }

      } catch (err) {
        console.log("AXIOS ERROR:", err);
      }
    };

    loadCoins();
  }, []);

  // ---------------------------
  // 2️⃣ REAL-TIME WS UPDATE
  // ---------------------------
  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);

      if (!data?.symbol) return;

      setCoins((prev) =>
        prev.map((c) =>
          c.symbol === data.symbol
            ? {
                ...c,
                lastPrice: data.price,
                highPrice: data.high || c.highPrice,
                lowPrice: data.low || c.lowPrice,
                volume: data.volume || c.volume,
              }
            : c
        )
      );
    };

    return () => ws.close();
  }, []);

  return (
    <div className="h-full w-full bg-[#0B0E11] border border-[#1F242C] flex flex-col">

      {/* HEADER */}
      <div className="px-4 py-2 border-b border-[#1F242C]">
        <div className="text-white font-semibold text-sm">선택된 코인</div>
      </div>

      {/* LIST */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">

        {coins.length === 0 && (
          <div className="text-gray-400 text-center mt-4">선택된 코인이 없습니다</div>
        )}

        {coins.map((coin, i) => (
          <div
            key={i}
            onClick={() => onCoinUpdate(coin)}  
            className="flex justify-between bg-[#111418] px-3 py-2 rounded border border-[#1F242C] cursor-pointer hover:bg-[#1A1F25]"
          >
            <span className="text-white font-semibold">{coin.symbol}</span>
            <span
              className={`${
                coin.lastPrice >= (coin.lastPrice||"N/A")
                  ? "text-green-400"
                  : "text-green-400"
              }`}
            >
              {parseFloat(coin.lastPrice).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coinlist;


