import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ChatBox from "./ChatBox";
import BuySell from "./BuySell";
import OrderBookandTrades from "./OrderBookandTrades";
import OpenPositions from "./OpenPositions";

function StatItem({ label, value }) {
  return (
    <div className="flex flex-col text-left min-w-max">
      <span className="text-[11px] text-gray-400">{label}</span>
      <span className="text-[14px] font-semibold text-white">{value}</span>
    </div>
  );
}

function TradingLayout({ symbol = "BINANCE:BTCUSDT" }) {
  // ====header section coinlist=======================================
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [frozenPrice, setFrozenPrice] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userData, setUserData] = useState(null);
  const token = localStorage.getItem("token");

  // When selectedCoin changes, freeze its price
  useEffect(() => {
    if (selectedCoin?.lastPrice) {
      setFrozenPrice(selectedCoin.lastPrice);
    }
  }, [selectedCoin]);

  // Create a modified coin object with frozen price
  const selectedCoinWithFrozenPrice = selectedCoin ? {
    ...selectedCoin,
    lastPrice: frozenPrice || selectedCoin.lastPrice,
    isFrozen: true
  } : null;

  const API_URL = import.meta.env.VITE_SELECTED_COINS_API;
  const WS_URL = import.meta.env.VITE_SELECTED_COINS_WS;

  const safeNum = (val) => {
    if (!val) return "--";
    const num = Number(val);
    return isNaN(num) ? "--" : num.toLocaleString();
  };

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
          setSelectedCoin(arr[0]);
        }
      } catch (err) {
        console.log("API ERROR:", err);
      }
    };

    loadCoins();
  }, []);

  useEffect(() => {
    if (selectedCoin?.lastPrice) {
      setFrozenPrice(selectedCoin.lastPrice);
    }
  }, [selectedCoin]);

  useEffect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onmessage = (msg) => {
      const d = JSON.parse(msg.data);

      if (!d.symbol) return;

      setCoins(prev =>
        prev.map(old =>
          old.symbol === d.symbol
            ? {
              ...old,
              lastPrice: d.lastPrice || d.price || d.p || old.lastPrice,
              highPrice: d.highPrice || d.h || old.highPrice,
              lowPrice: d.lowPrice || d.l || old.lowPrice,
              volume: d.volume || d.v || old.volume,
              priceChange: d.priceChange || d.P || old.priceChange,
              priceChangePercent:
                d.priceChangePercent || d.pcp || old.priceChangePercent,
            }
            : old
        )
      );
    };

    return () => ws.close();
  }, []);

  // =============================================
  useEffect(() => {

    const fetchUserProfile = async () => {
      try {
        const res = await axios.get(
          'https://test1.vaishnavithekua.com/api/website/getUser_Profile',
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },

          }
        );

        setUserData(res.data.data);
      } catch (err) {
        console.log("USER API ERROR:", err);
      }
    };

    fetchUserProfile();
  }, []);

  //   ==================chart section================
  const chartId = useRef(`tv_chart_${Math.random()}`);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;

    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,
          symbol,
          interval: "15",
          timezone: "Asia/Seoul",
          theme: "dark",
          style: "1",
          locale: "en",
          container_id: chartId.current,
          studies: [
            "MASimple@tv-basicstudies",
            "MASimple@tv-basicstudies",
            "MACD@tv-basicstudies",
            "Volume@tv-basicstudies",
          ],
          overrides: {
            "paneProperties.background": "#0e0f0f",
            "paneProperties.vertGridProperties.color": "rgba(255,255,255,0.06)",
            "paneProperties.horzGridProperties.color": "rgba(255,255,255,0.06)",
            "mainSeriesProperties.candleStyle.upColor": "#00BFA5",
            "mainSeriesProperties.candleStyle.downColor": "#E54E4E",
            "mainSeriesProperties.candleStyle.borderUpColor": "#00BFA5",
            "mainSeriesProperties.candleStyle.borderDownColor": "#E54E4E",
            "mainSeriesProperties.candleStyle.wickUpColor": "#00BFA5",
            "mainSeriesProperties.candleStyle.wickDownColor": "#E54E4E",
            "scalesProperties.textColor": "#d1d4dc",
          },
          studies_overrides: {
            "MASimple@tv-basicstudies.1.color": "#4AA8FF",
            "MASimple@tv-basicstudies.2.color": "#A7C5FF",
            "Volume.volume.color.0": "rgba(229,78,78,0.6)",
            "Volume.volume.color.1": "rgba(0,191,165,0.6)",
            "MACD.macd.color": "#4AA8FF",
            "MACD.signal.color": "#E5A95C",
            "MACD.histogram.color": "#00BFA5",
          },
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      const container = document.getElementById(chartId.current);
      if (container) container.innerHTML = "";
    };
  }, [symbol]);

  // Mobile responsive styles
  const isMobile = window.innerWidth < 768;

  return (
    <div className="w-full min-h-screen bg-[#0F1115] p-2 sm:p-4 text-gray-300">

      {/* Mobile Menu Button */}
      <div className="md:hidden mb-3">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-full bg-[#1A1D24] border border-[#2A2D35] rounded-md p-3 text-white flex items-center justify-between"
        >
          <span className="text-sm font-semibold">
            {selectedCoin?.symbol || "Select Coin"}
          </span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* HEADER - Responsive */}
      <div
        className={`w-full md:w-[75%] lg:w-[75%] xl:w-[75%]
    bg-[#1A1D24] border border-[#2A2D35] rounded-md mb-4
    flex flex-col md:flex-row items-start md:items-start p-3 md:p-4
    
    h-[272px] md:h-[72px]
    min-h-[272px] md:min-h-[72px]
    max-h-[272px] md:max-h-[72px]

    overflow-hidden
    ${isMobileMenuOpen ? 'block' : 'hidden md:flex'}
  `}
      >



        {/* Coin Selection Row */}
        <div className="flex items-center justify-between w-full md:w-auto mb-3 md:mb-0">
          <select
            value={selectedCoin?.symbol}
            onChange={(e) => {
              const c = coins.find((x) => x.symbol === e.target.value);
              setSelectedCoin(c);
              if (isMobile) setIsMobileMenuOpen(false);
            }}
            className="bg-[#111418] border border-[#2A2D35] text-white text-sm px-3 py-2 rounded-md w-full md:w-auto md:mr-6"
          >
            {coins.map((c) => (
              <option key={c.symbol} value={c.symbol}>{c.symbol}</option>
            ))}
          </select>
        </div>

        {/* Coin Info - Responsive Grid */}
        <div className="w-full md:flex-1">
          <div className="grid grid-cols-2 md:flex md:items-center gap-4 md:gap-6">

            {/* Coin Name + Price */}
            <div className="col-span-2 md:col-span-1 flex items-center gap-3 pr-0 md:pr-4 border-0 md:border-r border-[#1F232C] mb-2 md:mb-0">
              <h2 className="text-[16px] font-semibold text-white">
                {selectedCoin?.symbol || "--"}
              </h2>
              <span className="text-[#FF4747] text-xl font-semibold">
                {safeNum(coins.find(c => c.symbol === selectedCoin?.symbol)?.lastPrice)}
              </span>
            </div>

            {/* Stats Grid for Mobile, Flex for Desktop */}
            <div className="col-span-2 grid grid-cols-2 md:flex md:items-center gap-4 md:gap-6">
              <StatItem label="High" value={safeNum(coins.find(c => c.symbol === selectedCoin?.symbol)?.highPrice)} />
              <StatItem label="Low" value={safeNum(coins.find(c => c.symbol === selectedCoin?.symbol)?.lowPrice)} />
              <StatItem label="24h Vol" value={safeNum(coins.find(c => c.symbol === selectedCoin?.symbol)?.volume)} />
              <StatItem label="Open" value={safeNum(coins.find(c => c.symbol === selectedCoin?.symbol)?.openPrice)} />

              <div className="col-span-2 md:col-span-1">
                <StatItem
                  label="Change"
                  value={coins.find(c => c.symbol === selectedCoin?.symbol)?.priceChange || "--"}
                />
              </div>

              <div className="col-span-2 md:col-span-1">
                <StatItem
                  label="Change %"
                  value={
                    coins.find(c => c.symbol === selectedCoin?.symbol)?.priceChangePercent
                      ? coins.find(c => c.symbol === selectedCoin?.symbol)?.priceChangePercent + "%"
                      : "--"
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

        {/* LEFT MAIN AREA */}
        <div className="lg:col-span-9 flex flex-col gap-4 md:gap-6">

          {/* Chart + OrderBook + BuySell - Responsive Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

            {/* CHART - Full width on mobile, half on desktop */}
            <div className="lg:col-span-6 bg-[#1A1D24] border border-[#2A2D35] rounded-md h-[400px] md:h-[500px] lg:h-[600px]">
              <div id={chartId.current} className="w-full h-full"></div>
            </div>

            {/* Order Book and Trades - Below chart on mobile, right on desktop */}
            <div className="lg:col-span-3">
              <OrderBookandTrades />
            </div>

            {/* Buy/Sell Form - Below order book on mobile, right on desktop */}
            <div className="lg:col-span-3">
              <BuySell selectedCoin={selectedCoinWithFrozenPrice} />
            </div>
          </div>

          {/* Open Positions - Full width below */}
          <div className="w-full">
            <OpenPositions />
          </div>
        </div>

        {/* RIGHT SIDE AREA - Full width on mobile, sidebar on desktop */}
        <div className="lg:col-span-3 flex flex-col gap-4 sm:-mt-20" >

          {/* BOX4 - Stats or Info Box */}
          {/* BOX4 - Stats or Info Box */}
       <div className="bg-[#111418] border border-[#2A2D35] rounded-xl p-4 text-white shadow-md">

  {/* TOP SECTION - Profile */}
  <div className="flex items-center justify-between">
    
    {/* Avatar + Name + Level */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-sm">
        {userData?.name?.charAt(0) || "U"}
      </div>

      <div>
        <p className="font-semibold text-[15px]">
          {userData?.name || "--"}
        </p>
        <span className="text-xs text-gray-400">
          Level 9
        </span>
      </div>
    </div>

    {/* Silver Crown Icon */}
    <div className="w-8 h-8 bg-[#1F232C] rounded-full flex items-center justify-center">
      👑
    </div>
  </div>

  {/* BALANCES */}
  <div className="grid grid-cols-3 text-center mt-4 pb-3 border-b border-[#2A2D35]">
    
    <div>
      <p className="text-red-400 font-bold text-sm">
        {userData?.usdt?.toLocaleString() || "100,000,000.00"}
      </p>
      <span className="text-xs text-gray-400">USDT</span>
    </div>

    <div>
      <p className="text-red-400 font-bold text-sm">
        {userData?.bugs || "1,665"}
      </p>
      <span className="text-xs text-gray-400">Bugs</span>
    </div>

    <div>
      <p className="text-green-400 font-bold text-sm">
        {userData?.profit || "0"}
      </p>
      <span className="text-xs text-gray-400">Profit</span>
    </div>

  </div>

  {/* TABS LIKE IMAGE */}
  <div className="flex justify-between text-sm text-gray-300 mt-3">
    <button className="hover:text-white">USDT ▼</button>
    <button className="hover:text-white">BUGS ▼</button>
    <button className="hover:text-white">ITEM ▼</button>
    <button className="hover:text-white">Mypage</button>
  </div>
</div>



          {/* Chat Box - Below on mobile */}
          <ChatBox />
        </div>
      </div>
    </div>
  );
}

export default TradingLayout;