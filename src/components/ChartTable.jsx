import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const coins = [
  {
    icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    symbol: "BTC",
    name: "비트코인 (Bitcoin)",
    price: "87,035.92",
    change: "+1.04%",
    volume: "54.52M",
    marketcap: "1736.66B",
  },
  {
    icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    symbol: "ETH",
    name: "이더리움 (Ethereum)",
    price: "2,882.62",
    change: "+2.90%",
    volume: "22.07M",
    marketcap: "340.55B",
  },
  {
    icon: "https://cryptologos.cc/logos/solana-sol-logo.png",
    symbol: "SOL",
    name: "솔라나 (Solana)",
    price: "178.34",
    change: "+1.44%",
    volume: "11.25M",
    marketcap: "76.12B",
  },
  {
    icon: "https://cryptologos.cc/logos/xrp-xrp-logo.png",
    symbol: "XRP",
    name: "리플 (Ripple)",
    price: "0.6234",
    change: "-1.45%",
    volume: "12.91M",
    marketcap: "32.60B",
  },
  {
    icon: "https://cryptologos.cc/logos/dogecoin-doge-logo.png",
    symbol: "DOGE",
    name: "도지코인 (Dogecoin)",
    price: "0.1480",
    change: "+1.98%",
    volume: "8.12M",
    marketcap: "22.91B",
  },
];

const news = [
  "도지코인 급등: 그레이스케일 ETF로 밈코인에 월가의 힘 더해져",
  "리플(XRP) 8% 상승 — 프랭클린 템플턴, 그레이스케일 ETF 거래 시작",
  "유럽의 스테이블코인 위험은 '제한적'… MiCA 규제로 리스크 감소: ECB",
  "첫 도지코인 ETF 출시 — DOGE, 다음 주 $1 돌파할까?",
  "MON, 메인넷 출시 및 주요 거래소 상장",
];

const ChartTable = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("popularity");

  return (
    <div className="w-full min-h-screen bg-[#080D11] text-white py-12 flex justify-center px-4">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-10">

        {/* LEFT SIDE — TABLE */}
        <div className="w-full lg:w-[65%] bg-[#0D1217]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          <h1 className="text-2xl sm:text-3xl font-semibold mb-6 tracking-wide">
            랭킹
          </h1>

          {/* Tabs */}
          <div className="flex items-center gap-6 text-sm border-b border-gray-700/40 pb-3 mb-5 overflow-x-auto">
            {[
              "popularity",
              "new",
              "증가율 순위",
              "감소율 순위",
              "거래량 순위",
              "시가총액 순위",
            ].map((tab) => (
              <button
                key={tab}
                className={`pb-2 transition ${
                  activeTab === tab
                    ? "text-white font-semibold border-b-2 border-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "popularity"
                  ? "인기 순위"
                  : tab === "new"
                  ? "신규 코인"
                  : tab}
              </button>
            ))}
          </div>

          {/* Table Header */}
          <div className="min-w-[620px] grid grid-cols-5 text-gray-400 text-xs border-b border-gray-800/60 pb-3 uppercase tracking-wider">
            <p>코인</p>
            <p>최신 가격</p>
            <p>24시간 변화</p>
            <p>거래량</p>
            <p>시가총액</p>
          </div>

          {/* Table Rows */}
          {coins.map((c, i) => (
            <div
              key={i}
              className="min-w-[620px] grid grid-cols-5 py-4 border-b border-gray-800/50 hover:bg-white/5 rounded-md transition cursor-pointer"
              onClick={() =>
                navigate("/chart-details", {
                  state: c,
                })
              }
            >
              <div className="flex items-center gap-3">
                <img src={c.icon} className="w-9 h-9 rounded-full shadow-md" />
                <div>
                  <p className="text-[15px] font-medium">{c.symbol}</p>
                  <p className="text-gray-400 text-xs">{c.name}</p>
                </div>
              </div>

              <p className="font-light">{c.price}</p>

              <p
                className={`font-medium ${
                  c.change.includes("-") ? "text-red-400" : "text-green-400"
                }`}
              >
                {c.change}
              </p>

              <p className="text-gray-200">{c.volume}</p>
              <p className="text-gray-200">{c.marketcap}</p>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE — NEWS */}
        <div className="w-full lg:w-[35%] bg-[#0D1217]/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 sm:p-8 shadow-xl">
          
          <h1 className="text-2xl sm:text-3xl font-semibold mb-6 tracking-wide">
            트렌딩
          </h1>

          <div className="flex items-center gap-6 text-sm border-b border-gray-700/40 pb-3 mb-5 overflow-x-auto">
            <button className="text-white border-b-2 border-white pb-2 font-semibold">
              뉴스
            </button>
            <button className="text-gray-400 hover:text-gray-200">인사이트</button>
            <button className="text-gray-400 hover:text-gray-200">공지사항</button>
          </div>

          {/* News List */}
          <div className="space-y-6">
            {news.map((n, idx) => (
              <div
                key={idx}
                className="border-b border-gray-800/50 pb-4 hover:bg-white/5 rounded-md p-2 transition"
              >
                <p className="text-gray-200 leading-6">{n}</p>
                <p className="text-gray-500 text-xs mt-1">{11 + idx}시간 전</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ChartTable;
