import React, { useState, useEffect } from "react";
import axios from "axios";

export default function TradePanel({ selectedCoin }) {
  const [tab, setTab] = useState("limit");

  // USER BALANCE (FIAT)
  const [balance, setBalance] = useState(0);

  // USER COIN BALANCE (VERY IMPORTANT)
  const [coinBalance, setCoinBalance] = useState(0);

  // BUY states
  const [buyPrice, setBuyPrice] = useState("");
  const [buyQty, setBuyQty] = useState("");
  const [buyStop, setBuyStop] = useState("");
  const [buyError, setBuyError] = useState("");

  // SELL states
  const [sellPrice, setSellPrice] = useState("");
  const [sellQty, setSellQty] = useState("");
  const [sellStop, setSellStop] = useState("");
  const [sellError, setSellError] = useState("");

  const token = localStorage.getItem("token");

  // Fetch Balance + Coin Balance
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}getUser_Profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = res.data.data;

        // Fiat balance
        setBalance(data.blance);

        // Coin balance (IMPORTANT)
        if (selectedCoin && data.balances) {
          setCoinBalance(Number(data.balances[selectedCoin.symbol] || 0));
        }

      } catch (error) {
        console.log("Error fetching balance:", error);
      }
    };
    fetchBalance();
  }, [token, selectedCoin]);

  // Auto-update on coin change
  useEffect(() => {
    if (selectedCoin) {
      setBuyPrice(selectedCoin.lastPrice);
      setSellPrice(selectedCoin.lastPrice);
    }
  }, [selectedCoin]);

  // Calculate Total
  const calcTotal = (price, qty) => {
    if (!price || !qty) return "0.00";
    return (parseFloat(price) * parseFloat(qty)).toFixed(2);
  };

  // BUY VALIDATION
  useEffect(() => {
    if (!buyQty) {
      setBuyError("");
      return;
    }

    const usePrice = tab === "market" ? selectedCoin?.lastPrice : buyPrice;
    const total = calcTotal(usePrice, buyQty);

    if (parseFloat(total) > balance) {
      setBuyError("지갑 잔액이 부족합니다.");
    } else {
      setBuyError("");
    }
  }, [buyQty, buyPrice, tab, selectedCoin]);

  // SELL VALIDATION (FIXED — NOW CHECKS COIN BALANCE)
  useEffect(() => {
    if (!sellQty) {
      setSellError("");
      return;
    }

    const qtyNum = Number(sellQty);
    if (qtyNum > coinBalance) {
      setSellError("보유 코인이 부족합니다.");
    } else {
      setSellError("");
    }
  }, [sellQty, coinBalance]);

  // BUY BUTTON CHECK
  const validateBuy = () => {
    if (!buyQty) return setBuyError("수량을 입력해주세요.");
    if (buyError) return false;
    return true;
  };

  // SELL BUTTON CHECK
  const validateSell = () => {
    if (!sellQty) return setSellError("수량을 입력해주세요.");
    if (sellError) return false;
    return true;
  };

  // CREATE ORDER
  const createOrder = async (side) => {
    if (!selectedCoin) return;

    let price, qty;

    // PRICE
    if (tab === "market") {
      price = Number(selectedCoin.lastPrice);
    } else if (side === "buy") {
      price = Number(buyPrice);
    } else {
      price = Number(sellPrice);
    }

    // QTY
    qty = Number(side === "buy" ? buyQty : sellQty);

    // TOTAL
    const total = Number((price * qty).toFixed(2));

    // TYPE
    const orderType = tab === "stop" ? "stop-limit" : tab;
// STATUS (VERY IMPORTANT)
let orderStatus = "open";
if (orderType === "market") {
  orderStatus = "filled";
}
    // PAYLOAD
    const payload = {
      symbol: selectedCoin.symbol,
      type: orderType,
      side: side,
      price: price,
      qty: qty,
      total: total,
      status: orderStatus,
    };

    if (orderType === "stop-limit") {
      payload.stopPrice = Number(side === "buy" ? buyStop : sellStop);
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}createOrder`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("ORDER CREATED:", res.data);
      alert("Order Placed Successfully!");
    } catch (error) {
      console.error("ORDER ERROR:", error);
      alert("Order Failed!");
    }
  };

  return (
    <div className="bg-[#0B0E11] border border-[#2A2E39] w-full h-full p-4 rounded-xl text-gray-200 flex flex-col">

      {/* SELECTED COIN */}
      {selectedCoin && (
        <div className="mb-4 flex justify-between items-center">
          <span className="text-sm font-semibold text-white">
            {selectedCoin.symbol}
          </span>
          <span className="text-yellow-400 text-lg font-bold">
            {parseFloat(selectedCoin.lastPrice).toLocaleString()}
          </span>
        </div>
      )}

      {/* TABS */}
      <div className="flex gap-6 border-b border-[#2A2E39] pb-3 mb-4">
        {["limit", "market", "stop"].map((t) => (
          <button
            key={t}
            onClick={() => {
              setBuyError("");
              setSellError("");
              setTab(t);
            }}
            className={`pb-2 text-sm capitalize ${
              tab === t
                ? "text-yellow-400 border-b-2 border-yellow-400"
                : "text-gray-500"
            }`}
          >
            {t === "limit" && "지정가"}
            {t === "market" && "시장가"}
            {t === "stop" && "스탑-리밋"}
          </button>
        ))}
      </div>

      {/* BUY + SELL */}
      <div className="grid grid-cols-2 gap-6 flex-1 overflow-y-auto">

        {/* BUY FORM */}
        <div>
          <div className="text-xs text-gray-400 mb-1">
            사용 가능 (지갑): {balance?.toLocaleString()}
          </div>

          {tab === "stop" && (
            <>
              <label className="text-xs text-gray-400">스탑 가격</label>
              <input
                value={buyStop}
                onChange={(e) => setBuyStop(e.target.value)}
                className="w-full mt-1 mb-3 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
              />
            </>
          )}

          <label className="text-xs text-gray-400">가격</label>
          <input
            value={tab === "market" ? selectedCoin?.lastPrice : buyPrice}
            readOnly={tab === "market"}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder={tab === "market" ? "시장가" : ""}
            className="w-full mt-1 mb-1 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
          />

          <label className="text-xs text-gray-400">수량</label>
          <input
            value={buyQty}
            onChange={(e) => setBuyQty(e.target.value)}
            className="w-full mt-1 mb-1 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
          />

          {buyError && <p className="text-red-500 text-xs">{buyError}</p>}

          <label className="text-xs text-gray-400 mt-2 block">총합</label>
          <input
            value={
              tab === "market"
                ? calcTotal(selectedCoin?.lastPrice, buyQty)
                : calcTotal(buyPrice, buyQty)
            }
            readOnly
            className="w-full mt-1 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
          />
        </div>

        {/* SELL FORM */}
        <div>
          <div className="text-xs text-gray-400 mb-1">
            사용 가능 코인: {coinBalance}
          </div>

          {tab === "stop" && (
            <>
              <label className="text-xs text-gray-400">스탑 가격</label>
              <input
                value={sellStop}
                onChange={(e) => setSellStop(e.target.value)}
                className="w-full mt-1 mb-3 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
              />
            </>
          )}

          <label className="text-xs text-gray-400">가격</label>
          <input
            value={tab === "market" ? "" : sellPrice}
            readOnly={tab === "market"}
            onChange={(e) => setSellPrice(e.target.value)}
            placeholder={tab === "market" ? "시장가" : ""}
            className="w-full mt-1 mb-1 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
          />

          <label className="text-xs text-gray-400">수량</label>
          <input
            value={sellQty}
            onChange={(e) => setSellQty(e.target.value)}
            className="w-full mt-1 mb-1 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
          />

          {sellError && <p className="text-red-500 text-xs">{sellError}</p>}

          <label className="text-xs text-gray-400 mt-2 block">총합</label>
          <input
            value={
              tab === "market"
                ? calcTotal(selectedCoin?.lastPrice, sellQty)
                : calcTotal(sellPrice, sellQty)
            }
            readOnly
            className="w-full mt-1 bg-[#111418] border border-[#2A2E39] rounded-md px-3 py-2 text-sm text-white"
          />
        </div>
      </div>

      {/* BUTTONS */}
      <div className="grid grid-cols-2 gap-4 mt-5">
        <button
          onClick={() => validateBuy() && createOrder("buy")}
          className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-md text-sm font-semibold"
        >
          매수 / 롱
        </button>

        <button
          onClick={() => validateSell() && createOrder("sell")}
          className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-md text-sm font-semibold"
        >
          매도 / 숏
        </button>
      </div>
    </div>
  );
}
