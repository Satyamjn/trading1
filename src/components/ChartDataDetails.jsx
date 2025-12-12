import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ChartDataDetails() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    navigate("/");
    return null;
  }

  const { icon, name, symbol, change, price } = state;

  // FIX: Convert price string → Number safely
  const cleanPrice = Number(String(price).replace(/,/g, ""));

  const isPositive = !change.startsWith("-");

  return (
    <div className="min-h-screen w-full bg-[#080D11] text-white flex justify-center px-4 py-12">
      <div className="w-full max-w-3xl bg-[#0A1114]/80 border border-[#1A2A2F] rounded-3xl p-8 shadow-xl">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="text-gray-300 hover:text-white mb-6 flex items-center gap-2"
        >
          <span className="text-lg">←</span> 뒤로가기
        </button>

        {/* Header */}
        <div className="flex items-center gap-4">
          <img src={icon} alt="coin" className="w-14 h-14 rounded-full" />

          <div>
            <h1 className="text-3xl font-bold">{symbol}</h1>
            <p className="text-gray-400 text-sm">{name}</p>

            <p
              className={`text-lg font-semibold ${
                isPositive ? "text-green-400" : "text-red-400"
              }`}
            >
              {change}
            </p>
          </div>
        </div>

        {/* Price */}
        <div className="mt-6">
          <h2 className="text-gray-400 text-sm">현재 가격</h2>
          <p className="text-4xl font-bold mt-1">
            ${cleanPrice.toLocaleString()}
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">

          {/* 24h Change */}
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">24시간 변동</p>
            <p
              className={`text-2xl font-semibold mt-2 ${
                isPositive ? "text-green-400" : "text-red-400"
              }`}
            >
              {change}
            </p>
          </div>

          {/* Market Type */}
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">시장 종류</p>
            <p className="text-xl font-semibold mt-2">선물 거래</p>
          </div>

          {/* 24h High */}
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">24시간 최고가</p>
            <p className="text-xl font-semibold mt-2">
              ${(cleanPrice * 1.02).toFixed(4)}
            </p>
          </div>

          {/* 24h Low */}
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">24시간 최저가</p>
            <p className="text-xl font-semibold mt-2">
              ${(cleanPrice * 0.98).toFixed(4)}
            </p>
          </div>

          {/* Volume */}
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">24시간 거래량</p>
            <p className="text-xl font-semibold mt-2">
              {(Math.random() * 5000000).toFixed(0)} USDT
            </p>
          </div>

          {/* Market Cap */}
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-sm">시가총액</p>
            <p className="text-xl font-semibold mt-2">
              ${(Math.random() * 1000000000).toLocaleString()}
            </p>
          </div>
        </div>

        {/* INFO */}
        <div className="mt-10 bg-white/5 p-6 rounded-2xl border border-white/10">
          <h2 className="text-xl font-bold mb-3">코인 정보</h2>
          <p className="text-gray-300 leading-relaxed text-sm">
            {name}는(은) 암호화폐 시장에서 높은 유동성과 거래량을 보유한 디지털 자산입니다.  
            본 데이터는 모의거래용 참고 정보이며 실제 가격과 차이가 있을 수 있습니다.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() =>
              navigate("/tradingview", {
                state: state,
              })
            }
            className="
              px-8 py-4 
              bg-[#11C09C] 
              text-black 
              font-bold 
              rounded-xl 
              hover:bg-[#0fa988] 
              shadow-[0_0_20px_rgba(17,192,156,0.4)]
              hover:scale-105 transition
            "
          >
            거래 시작하기
          </button>
        </div>

      </div>
    </div>
  );
}
