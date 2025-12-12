import React, { useEffect, useState } from "react";
import { MarketList } from "./MarketList";
import { TradingChart } from "./TradingChart";
import TradePanel from "./TradePanel";
import OpenPositions from "./OpenPositions";
import ChatBox from "./ChatBox";
import MobileTabs from "./MobileTabs";
import Coinlist from "./Coinlist";
import axios from "axios";


const Containt = () => {
  const [ticker, setTicker] = useState([]);

  const [selectedCoin, setSelectedCoin] = useState(null);



// API CALL ONLY ONCE
useEffect(() => {
  axios
    .get(`${import.meta.env.VITE_API_URL}showCoinsData`)
    .then((res) => {
      setTicker(res.data.result[0]);
    })
    .catch((err) => console.log("API ERROR →", err));
}, []);


  const getExpiryTime = (timestamp) => {
  const now = Date.now();
  const diff = timestamp - now;

  if (diff <= 0) return "Expired";

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

  return `${days}d ${hours}h`;
};

  

  return (
    <div className="min-h-screen bg-[#0B0E11] flex flex-col">


   <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide">

  {/* MAIN INSTRUMENT */}
  <div className="flex items-center gap-3 min-w-max pr-4 border-r border-[#1F232C]">
    
    {/* Instrument Name */}
    <h2 className="text-[16px] font-semibold text-white tracking-wide">
      {ticker?.instrument_name || "Loading..."}
    </h2>

    {/* Mark Price (API me nahi hai → show strike as placeholder OR "--") */}
    <span className="text-[#FF4747] text-xl font-semibold">
      {ticker?.mark_price?.toFixed(2) || ticker?.strike || "--"}
    </span>

    {/* Delta (API me nahi hai → static 0.0x) */}
    <span className="bg-[#2A2E39] text-yellow-400 text-[11px] px-2 py-1 rounded-[4px] border border-yellow-400/20">
      {ticker?.greeks?.delta
        ? (ticker.greeks.delta * 10).toFixed(2) + "x"
        : "0.0x"}
    </span>

  </div>

  {/* LIVE STATS GRID */}
  <div className="flex items-center gap-6 min-w-max">
    
    {/* INDEX PRICE (API me nahi hai) */}
    <StatItem label="Index" value={ticker?.price_index || "--"} />

    {/* Mark Price (fallback strike) */}
    <StatItem label="Mark" value={ticker?.mark_price || ticker?.strike || "--"} />

      <StatItem label="Contract Size" value={ticker?.contract_size || "--"} />


    {/* Volume (API me nahi hai) */}
    <StatItem label="Tick Size" value={ticker?.tick_size || "--"} />

    {/* Strike (API me available) */}
    <StatItem label="Strike" value={ticker?.strike || "--"} />

    {/* Time to Expiry (API me timestamp hai → calculate) */}
    <StatItem
      label="Time to Expiry"
      value={
        ticker?.expiration_timestamp
          ? getExpiryTime(ticker.expiration_timestamp)
          : "--"
      }
    />

    {/* Greeks (API me nahi hain) */}
       <StatItem label="Maker Fee" value={ticker?.maker_commission || "--"} />

    <StatItem label="Taker Fee" value={ticker?.taker_commission || "--"} />
  </div>
</div>

     


      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-hidden p-4">

        {/* DESKTOP LAYOUT */}
        <div className="hidden lg:flex flex-col h-full">

          {/* TOP SECTION */}
          <div className="grid grid-cols-[1fr_300px_300px_300px] gap-4 h-[65vh]">

            {/* Trading Chart */}
            <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
              <TradingChart />
            </div>

            {/* Order List */}
            <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
              <MarketList />
            </div>

            {/* Book Order / Buy Sell */}
            <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
              <TradePanel selectedCoin={selectedCoin} />

            </div>

            {/* Coinlist */}
            <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
              {/* <ChatBox /> */}
              <Coinlist onCoinUpdate={(coin) => setSelectedCoin(coin)} />


            </div>

          </div>

          {/* BOTTOM FULL WIDTH SECTION */}
          <div className="grid grid-cols-2 mt-4 h-[50vh] rounded-lg border border-[#2A2E39] overflow-hidden">
            <OpenPositions />

            <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
              <ChatBox />
            </div>
          </div>

        </div>

        <div className="lg:hidden flex flex-col gap-4">

          {/* CHART */}
          <div className="rounded-lg border border-[#2A2E39] overflow-hidden h-[45vh]">
            <TradingChart />
          </div>

          {/* MARKET LIST */}
          <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
            <MarketList />
          </div>

          {/* BUY / SELL PANEL */}

          {/* BUY / SELL PANEL */}
          <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
            <TradePanel selectedCoin={selectedCoin} />


          </div>

          {/* TABS: Chat / Open Positions */}
          <div className="rounded-lg border border-[#2A2E39] overflow-hidden">
            <MobileTabs />
          </div>

        </div>


      </div>

    </div>
  );
};

export function StatItem({ label, value, isNegative }) {
  return (
    <div className="flex flex-col min-w-max">
      <span className="text-[11px] text-gray-400 uppercase tracking-wide">
        {label}
      </span>
      <span
        className={`text-[13px] font-semibold ${isNegative ? "text-red-400" : "text-white"
          }`}
      >
        {value}
      </span>
    </div>
  );
}


export default Containt;