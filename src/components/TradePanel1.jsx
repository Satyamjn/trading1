import React from "react";

const TradePanel1 = ({ side, setSide }) => {
  return (
    <div className="w-[350px] bg-[#0B0E11] border border-[#1F242C] rounded-lg p-4 text-gray-200">

      {/* Header */}
      <div className="mb-4">
        <h2 className="text-base font-bold">ETH-220916-1400-C</h2>

        <div className="flex gap-3 mt-1">
          <span className="text-green-400 font-semibold text-sm">179.0</span>
          <span className="text-gray-400 text-sm">Mark: 165.1</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-[#111418] rounded-lg p-1 mb-5">
        <button
          onClick={() => setSide("open")}
          className={`flex-1 py-2 text-xs rounded-md transition ${
            side === "open"
              ? "bg-[#2A2E39] text-white"
              : "text-gray-400"
          }`}
        >
          Open Position
        </button>

        <button
          onClick={() => setSide("close")}
          className={`flex-1 py-2 text-xs rounded-md transition ${
            side === "close"
              ? "bg-[#F0B90B] text-black"
              : "text-gray-400"
          }`}
        >
          Close
        </button>
      </div>

      {/* Available Balance */}
      <div className="bg-[#111418] p-3 rounded-lg border border-[#2A2E39] mb-5">
        <div className="text-xs">
          <span className="text-gray-400">Available:</span>{" "}
          <span className="text-white font-semibold">998,108.09 USDT</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-5">
        <label className="text-gray-400 text-xs">Price</label>
        <div className="bg-[#111418] mt-1 p-3 border border-[#2A2E39] rounded-lg">
          <span className="text-white text-lg">165.00</span>
        </div>

        <div className="text-[10px] text-gray-400 mt-1">
          Sell Price Floor: 0.1
        </div>
      </div>

      {/* Amount */}
      <div>
        <label className="text-gray-400 text-xs">Amount</label>

        <div className="bg-[#111418] mt-1 p-3 border border-[#2A2E39] rounded-lg">
          <span className="text-white text-lg">1.00</span>
        </div>

        <div className="flex justify-between text-[10px] text-gray-500 mt-2">
          <span>Max Amount: 1.07</span>
          <span>≈ 165 USDT</span>
        </div>
      </div>

    </div>
  );
};

export default TradePanel1;
