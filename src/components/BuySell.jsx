import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { UserContext } from "./UserContext";


function BuySell({ selectedCoin }) {
  const { user, updateUserBalance } = useContext(UserContext);
const [userEditedPrice, setUserEditedPrice] = useState(false);
const [userEditedBuyPrice, setUserEditedBuyPrice] = useState(false);
const [userEditedSellPrice, setUserEditedSellPrice] = useState(false);

  const [tab, setTab] = useState("limit");

  // USER BALANCE (FIAT)
  const balance = user?.blance || 0;

  // USER COIN BALANCE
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

  // -------------------------------------------
  // SET COIN BALANCE FROM USER CONTEXT
  // -------------------------------------------
  useEffect(() => {
    if (selectedCoin && user?.balances) {
      setCoinBalance(Number(user.balances[selectedCoin.symbol] || 0));
    }
  }, [selectedCoin, user]);

  // -------------------------------------------
  // SET BUY/SELL PRICE BASED ON COIN CHANGE
  // -------------------------------------------
// When coin changes → allow auto-fill
useEffect(() => {
  if (selectedCoin) {
    setUserEditedPrice(false);
  }
}, [selectedCoin]);
  

  useEffect(() => {
  if (!selectedCoin) return;

  if (tab === "market") {
    setBuyPrice(selectedCoin.lastPrice);
    setSellPrice(selectedCoin.lastPrice);
    return;
  }

  // BUY input auto-change only if user did NOT manually edit it
  if (!userEditedBuyPrice) {
    setBuyPrice(selectedCoin.lastPrice);
  }

  // SELL input auto-change only if user did NOT manually edit it
  if (!userEditedSellPrice) {
    setSellPrice(selectedCoin.lastPrice);
  }
}, [selectedCoin, tab]);

    
  // -------------------------------------------
  // CALCULATE TOTAL
  // -------------------------------------------
  const calcTotal = (price, qty) => {
    if (!price || !qty) return "0.00";
    return (parseFloat(price) * parseFloat(qty)).toFixed(2);
  };

  // -------------------------------------------
  // BUY VALIDATION
  // -------------------------------------------
  useEffect(() => {
    if (!buyQty) return setBuyError("");

    const usePrice = tab === "market" ? selectedCoin?.lastPrice : buyPrice;
    const total = calcTotal(usePrice, buyQty);

    if (parseFloat(total) > balance) {
      setBuyError("지갑 잔액이 부족합니다.");
    } else setBuyError("");
  }, [buyQty, buyPrice, tab, selectedCoin, balance]);

  // -------------------------------------------
  // SELL VALIDATION (Check coin balance)
  // -------------------------------------------
  useEffect(() => {
    if (!sellQty) return setSellError("");

    const qtyNum = Number(sellQty);
    if (qtyNum > coinBalance) {
      setSellError("보유 코인이 부족합니다.");
    } else setSellError("");
  }, [sellQty, coinBalance]);

  // -------------------------------------------
  // CREATE ORDER
  // -------------------------------------------
  const createOrder = async (side) => {
    if (!selectedCoin) return;

    let price = tab === "market" ? selectedCoin.lastPrice : side === "buy" ? buyPrice : sellPrice;
    let qty = Number(side === "buy" ? buyQty : sellQty);
    let total = Number((price * qty).toFixed(2));
    let orderType = tab === "stop" ? "stop-limit" : tab;

    let payload = {
      symbol: selectedCoin.symbol,
      type: orderType,
      side,
      price: Number(price),
      qty,
      total,
      status: orderType === "market" ? "filled" : "open",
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

      // 🔥 Now update user balance globally
      updateUserBalance();

    } catch (error) {
      console.error("ORDER ERROR:", error);
      alert("Order Failed!");
    }
  };

  return (
    <div className="col-span-3 bg-[#1A1D24] border border-[#2A2D35] rounded-md h-[600px] p-4 overflow-y-auto text-white">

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
        {["limit", "market"].map((t) => (
          <button
            key={t}
            onClick={() => {
              setBuyError("");
              setSellError("");
              setTab(t);
            }}
            className={`pb-2 text-sm capitalize ${tab === t
                ? "text-yellow-400 border-b-2 border-yellow-400"
                : "text-gray-500"
              }`}
          >
            {t === "limit" && "지정가"}
            {t === "market" && "시장가"}

          </button>
        ))}

      </div>

      {/* BUY + SELL */}
      <div className="grid grid-cols-2 gap-6">

        {/* BUY FORM */}
        <div>
          <div className="text-xs text-gray-400 mb-1">
            사용 가능 (지갑): {balance.toLocaleString()}
          </div>



          <label className="text-xs text-gray-400">가격</label>
          <input
            value={tab === "market" ? selectedCoin?.lastPrice : buyPrice}
            readOnly={tab === "market"}
          onChange={(e) => {
  if (tab === "limit") {
    setUserEditedBuyPrice(true);
    setBuyPrice(e.target.value);
  }
}}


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



          <label className="text-xs text-gray-400">가격</label>
          <input
            value={tab === "market" ? selectedCoin?.lastPrice : sellPrice}
            readOnly={tab === "market"}
         onChange={(e) => {
  if (tab === "limit") {
    setUserEditedSellPrice(true);
    setSellPrice(e.target.value);
  }
}}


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
          onClick={() => !buyError && createOrder("buy")}
          className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-md text-sm font-semibold"
        >
          매수 / 롱
        </button>

        <button
          onClick={() => !sellError && createOrder("sell")}
          className="bg-red-600 hover:bg-red-700 text-white py-3 rounded-md text-sm font-semibold"
        >
          매도 / 숏
        </button>
      </div>
    </div>
  );
}

export default BuySell;
