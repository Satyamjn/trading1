import React from 'react'
import axios from "axios";
import { useEffect, useRef, useState } from "react";
const OrderBookandTrades = () => {
    
  const [asks, setAsks] = useState([]);
  const [bids, setBids] = useState([]);
  const [lastPrice, setLastPrice] = useState(null);
  const [trades, setTrades] = useState([]);
  const [activeTab, setActiveTab] = useState("orderbook");

  const ORDERBOOK_API = import.meta.env.VITE_ORDERBOOK_API;
  const ORDERBOOK_WS = import.meta.env.VITE_ORDERBOOK_WS;

  const TRADES_API = import.meta.env.VITE_TRADES_API;
  const TRADES_WS = import.meta.env.VITE_TRADES_WS;

  // ---------------------------
  // 1️⃣ INITIAL REST (ORDERBOOK)
  // ---------------------------
  useEffect(() => {
    const loadInitial = async () => {
      try {
        const res = await axios.get(ORDERBOOK_API);
        const data = res.data;

        setAsks(data.asks.slice(0, 20));
        setBids(data.bids.slice(0, 20));
        setLastPrice(data.bids[0][0]);
      } catch (err) {
        console.log("REST ERROR:", err);
      }
    };

    loadInitial();
  }, []);

  // ---------------------------
  // 2️⃣ REAL-TIME ORDERBOOK WEBSOCKET
  // ---------------------------
  useEffect(() => {
    const ws = new WebSocket(ORDERBOOK_WS);

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);

      if (data.a) setAsks(data.a.slice(0, 20));
      if (data.b) {
        setBids(data.b.slice(0, 20));
        setLastPrice(data.b[0][0]);
      }
    };

    return () => ws.close();
  }, []);

  // ---------------------------
  // 3️⃣ INITIAL REST (TRADES)
  // ---------------------------
  useEffect(() => {
    const loadTrades = async () => {
      try {
        const res = await axios.get(TRADES_API);
        const data = res.data;

        const mapped = data.map((t) => ({
          price: parseFloat(t.price),
          qty: parseFloat(t.qty),
          total: parseFloat(t.quoteQty),
          side: t.isBuyerMaker ? "sell" : "buy",
          time: t.time,
        }));

        setTrades(mapped.slice(0, 40));
      } catch (err) {
        console.log("TRADES REST ERROR:", err);
      }
    };
    loadTrades();
  }, []);

  // ---------------------------
  // 4️⃣ REAL-TIME TRADES WEBSOCKET
  // ---------------------------
  useEffect(() => {
    const ws = new WebSocket(TRADES_WS);

    ws.onmessage = (event) => {
      const t = JSON.parse(event.data);

      const trade = {
        price: parseFloat(t.p),
        qty: parseFloat(t.q),
        total: parseFloat(t.p) * parseFloat(t.q),
        side: t.m ? "sell" : "buy",
        time: t.T,
      };

      setTrades((prev) => [trade, ...prev.slice(0, 40)]);
    };

    return () => ws.close();
  }, []);
  // ======================================================================== 
  return (
     
              <div className="col-span-3 bg-[#1A1D24] border border-[#2A2D35] rounded-md h-[600px] flex items-center justify-center">
 {/* BOX 1 → ORDERBOOK + TRADES   orderBook.js*/}
              <div className="w-full h-full flex flex-col text-[11px]">

                {/* -------- TOP TABS -------- */}
                <div className="flex items-center px-3 py-2 border-b border-[#1F242C] text-[12px]">
                  <span
                    onClick={() => setActiveTab("orderbook")}
                    className={`mr-4 cursor-pointer ${activeTab === "orderbook" ? "text-yellow-400 font-semibold" : "text-gray-500"
                      }`}
                  >
                    오더북
                  </span>

                  <span
                    onClick={() => setActiveTab("trades")}
                    className={`cursor-pointer ${activeTab === "trades" ? "text-yellow-400 font-semibold" : "text-gray-500"
                      }`}
                  >
                    최근 거래
                  </span>
                </div>

                {/* ORDERBOOK TAB */}
                {activeTab === "orderbook" && (
                  <>
                    {/* COLUMN TITLES */}
                    <div className="grid grid-cols-3 px-3 py-2 border-b border-[#1F242C] text-gray-500 text-[11px]">
                      <span>가격 (USD)</span>
                      <span className="text-right">수량</span>
                      <span className="text-right">총합</span>
                    </div>

                    {/* ASKS */}
                    <div className="flex-1 overflow-y-auto custom-scroll">
                      {asks.map((row, i) => {
                        const price = parseFloat(row[0]).toLocaleString();
                        const size = parseFloat(row[1]).toFixed(3);
                        const total = (row[0] * row[1]).toFixed(3);

                        return (
                          <div key={i} className="relative grid grid-cols-3 px-3 py-[5px] text-right">
                            <div className="absolute right-0 top-0 bottom-0 bg-red-900/40" style={{ width: `${(i + 1) * 12}%` }} />
                            <span className="text-left text-[#FF4747] relative z-10">{price}</span>
                            <span className="relative z-10">{size}</span>
                            <span className="relative z-10">{total}</span>
                          </div>
                        );
                      })}
                    </div>

                    {/* MID PRICE */}
                    <div className="flex justify-center items-center py-2 border-y border-[#1F242C] bg-[#131722] text-[13px] font-semibold">
                      <span className="text-yellow-400">
                        ↕ {lastPrice ? parseFloat(lastPrice).toLocaleString() : "---"}
                      </span>
                    </div>

                    {/* BIDS */}
                    <div className="flex-1 overflow-y-auto custom-scroll">
                      {bids.map((row, i) => {
                        const price = parseFloat(row[0]).toLocaleString();
                        const size = parseFloat(row[1]).toFixed(3);
                        const total = (row[0] * row[1]).toFixed(3);

                        return (
                          <div key={i} className="relative grid grid-cols-3 px-3 py-[5px] text-right">
                            <div className="absolute right-0 top-0 bottom-0 bg-green-900/40" style={{ width: `${(i + 1) * 12}%` }} />

                            <span className="text-left text-green-400 relative z-10">{price}</span>
                            <span className="relative z-10">{size}</span>
                            <span className="relative z-10">{total}</span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* TRADES TAB */}
                {activeTab === "trades" && (
                  <div className="flex-1 overflow-y-auto p-2">
                    {trades.map((t, i) => (
                      <div
                        key={i}
                        className="grid grid-cols-3 px-2 py-[6px] text-[12px]"
                      >
                        <span className={t.side === "buy" ? "text-green-400" : "text-red-400"}>
                          {t.price.toLocaleString()}
                        </span>

                        <span className="text-right text-gray-300">
                          {t.qty.toFixed(6)}
                        </span>

                        <span className="text-right text-gray-500">
                          {t.total.toFixed(3)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>

  )
}

export default OrderBookandTrades