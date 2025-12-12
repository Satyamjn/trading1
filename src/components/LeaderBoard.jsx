// src/components/LeaderBoard.jsx
import React, { useEffect, useState } from "react";
import { Crown, Search, Trophy, TrendingUp, Target, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const periods = [
  { key: "monthly", label: "월간" },
  { key: "all", label: "전체" },
];

// --- 더미 데이터 ---
const dummyData = [
  {
    _id: "1",
    name: "CryptoKing",
    avatar: "https://i.pravatar.cc/150?img=1",
    pnl: 12450,
    returnPct: 24.5,
    trades: 82,
    winRate: 63,
    wins: 52,
  },
  {
    _id: "2",
    name: "SharkTrader",
    avatar: "https://i.pravatar.cc/150?img=2",
    pnl: 9820,
    returnPct: 19.3,
    trades: 104,
    winRate: 58,
    wins: 60,
  },
  {
    _id: "3",
    name: "AlphaWolf",
    avatar: "https://i.pravatar.cc/150?img=3",
    pnl: 7115,
    returnPct: 15.9,
    trades: 62,
    winRate: 71,
    wins: 44,
  },
  {
    _id: "4",
    name: "MoonBag",
    avatar: "https://i.pravatar.cc/150?img=4",
    pnl: 6900,
    returnPct: 13.2,
    trades: 53,
    winRate: 60,
    wins: 32,
  },
  {
    _id: "5",
    name: "BinanceBoss",
    avatar: "https://i.pravatar.cc/150?img=5",
    pnl: 5740,
    returnPct: 11.4,
    trades: 44,
    winRate: 55,
    wins: 24,
  },
];

export default function LeaderBoard() {
  const [data, setData] = useState([]);
  const [period, setPeriod] = useState("monthly");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("pnl");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setData(dummyData);
  }, [period]);

  // 🔥 정렬
  const sorted = [...data].sort((a, b) => {
    if (sortBy === "pnl") return b.pnl - a.pnl;
    if (sortBy === "roi") return b.returnPct - a.returnPct;
    if (sortBy === "winRate") return b.winRate - a.winRate;
    return 0;
  });

  // 🔥 검색 필터
  const filtered = sorted.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sort options for mobile
  const sortOptions = [
    { key: "pnl", label: "PnL", icon: TrendingUp },
    { key: "roi", label: "수익률", icon: BarChart3 },
    { key: "winRate", label: "승률", icon: Target },
  ];

  return (
    <div className="min-h-screen w-full bg-[#080D11] p-3 sm:p-4 md:p-6">
      <div className="w-full max-w-6xl mx-auto">

        {/* 🏆 보상 배너 */}
        <div className="w-full bg-gradient-to-r from-[#11C09C]/20 to-[#11C09C]/10 border border-[#11C09C]/30 shadow-xl p-4 sm:p-5 mb-4 sm:mb-6 rounded-2xl sm:rounded-3xl flex items-start sm:items-center gap-3 sm:gap-4">
          <Crown size={32} className="text-[#11C09C] flex-shrink-0 mt-1 sm:mt-0" />
          <div className="flex-1">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-tight">
              월간 상금 풀: $1,000 USDT 🎁
            </h2>
            <p className="text-[#11C09C] opacity-80 text-xs sm:text-sm mt-1">
              상위 트레이더는 모의거래 성과에 따라 보상을 획득합니다.
            </p>
          </div>
        </div>

        {/* 본문 카드 */}
        <div className="bg-[#0A1114]/60 border border-[#11C09C]/20 shadow-[0_0_30px_rgba(17,192,156,0.08)] rounded-2xl sm:rounded-3xl p-3 sm:p-4 md:p-6">

          {/* 헤더 */}
          <div className="flex flex-col gap-4 md:gap-6 mb-4 md:mb-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white drop-shadow-[0_0_10px_#11C09C]">
                  리더보드
                </h2>
                <p className="text-[#11C09C] opacity-80 text-xs sm:text-sm mt-1">
                  손익(PnL), 수익률(ROI%), 승률 기반 랭킹
                </p>
              </div>
              
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                className="md:hidden bg-[#071014] border border-[#0f1a18] p-2 rounded-md"
              >
                <Search size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col gap-3">
              {/* Search Input - Mobile Expanded */}
              <div className={`${isSearchExpanded ? 'block' : 'hidden'} md:block`}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-[#071014] border border-[#0f1a18] pl-10 pr-3 py-2 rounded-md placeholder:text-gray-400 text-white"
                    placeholder="트레이더 검색..."
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {/* Mobile Sort Options */}
                <div className="md:hidden flex gap-2 overflow-x-auto pb-2">
                  {sortOptions.map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.key}
                        onClick={() => setSortBy(option.key)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition flex-shrink-0 ${
                          sortBy === option.key
                            ? "bg-[#11C09C]/20 text-white"
                            : "bg-[#061012]/40 text-[#9aa0a1]"
                        }`}
                      >
                        <Icon size={16} />
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Desktop Sort Options */}
                <div className="hidden md:flex gap-2 bg-[#061012]/40 p-1 rounded-full">
                  {sortOptions.map((option) => (
                    <button
                      key={option.key}
                      onClick={() => setSortBy(option.key)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                        sortBy === option.key
                          ? "bg-[#11C09C]/20 text-white shadow"
                          : "text-[#9aa0a1] hover:text-white"
                      }`}
                    >
                      {option.label}별 정렬
                    </button>
                  ))}
                </div>

                {/* Period Filter */}
                <div className="flex gap-2 bg-[#061012]/40 p-1 rounded-full ml-auto">
                  {periods.map((p) => (
                    <button
                      key={p.key}
                      onClick={() => setPeriod(p.key)}
                      className={`px-3 py-2 rounded-full text-sm font-medium transition flex-shrink-0 ${
                        period === p.key
                          ? "bg-[#11C09C]/20 text-white shadow"
                          : "text-[#9aa0a1] hover:text-white"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block">
            <div className="overflow-x-auto">
              <div className="min-w-[750px] grid grid-cols-7 gap-4 px-4 py-3 text-xs text-[#11C09C]/80 border-b border-[#11C09C]/10 uppercase">
                <div>순위</div>
                <div className="col-span-2">트레이더</div>
                <div>PnL</div>
                <div>수익률</div>
                <div>승률</div>
                <div>거래 수</div>
              </div>

              {/* Desktop Data Rows */}
              <div>
                {filtered.map((u, idx) => (
                  <div
                    key={u._id}
                    onClick={() => navigate("/profile", { state: u })}
                    className="grid grid-cols-7 gap-4 items-center px-4 py-4 hover:bg-white/5 transition rounded-md cursor-pointer"
                  >
                    <div className="font-bold text-lg">
                      {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`}
                    </div>

                    <div className="col-span-2 flex items-center gap-3">
                      <img
                        src={u.avatar}
                        className="w-10 h-10 rounded-full border border-[#11C09C]/30"
                        alt={u.name}
                      />
                      <div className="font-semibold text-white">{u.name}</div>
                    </div>

                    <div className={`font-semibold ${u.pnl >= 0 ? "text-[#11C09C]" : "text-red-400"}`}>
                      {u.pnl >= 0 ? `+$${u.pnl.toLocaleString()}` : `-$${Math.abs(u.pnl).toLocaleString()}`}
                    </div>

                    <div className={`font-semibold ${u.returnPct >= 0 ? "text-[#11C09C]" : "text-red-400"}`}>
                      {u.returnPct}%
                    </div>

                    <div className="text-white">{u.winRate}%</div>

                    <div className="text-gray-300">{u.trades}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((u, idx) => (
              <div
                key={u._id}
                onClick={() => navigate("/profile", { state: u })}
                className="bg-[#0A1114]/80 border border-[#11C09C]/15 rounded-xl p-4 hover:bg-white/5 transition cursor-pointer"
              >
                {/* Top Row: Rank and Trader Info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="font-bold text-xl">
                      {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`}
                    </div>
                    <img
                      src={u.avatar}
                      className="w-12 h-12 rounded-full border border-[#11C09C]/30"
                      alt={u.name}
                    />
                    <div>
                      <div className="font-semibold text-white text-lg">{u.name}</div>
                      <div className="text-gray-400 text-sm">{u.trades} 거래</div>
                    </div>
                  </div>
                  <Trophy size={24} className="text-[#11C09C]/50" />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <div className="text-gray-400 text-xs mb-1">PnL</div>
                    <div className={`font-semibold ${u.pnl >= 0 ? "text-[#11C09C]" : "text-red-400"}`}>
                      {u.pnl >= 0 ? `+$${u.pnl.toLocaleString()}` : `-$${Math.abs(u.pnl).toLocaleString()}`}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-gray-400 text-xs mb-1">수익률</div>
                    <div className={`font-semibold ${u.returnPct >= 0 ? "text-[#11C09C]" : "text-red-400"}`}>
                      {u.returnPct}%
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-gray-400 text-xs mb-1">승률</div>
                    <div className="text-white font-semibold">{u.winRate}%</div>
                  </div>
                </div>

                {/* Wins Info */}
                <div className="mt-3 pt-3 border-t border-[#11C09C]/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">승리: {u.wins}회</span>
                    <span className="text-gray-400">승률: {u.winRate}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>                                  

        </div>
      </div>
    </div>
  );
}