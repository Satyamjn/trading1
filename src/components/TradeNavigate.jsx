import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const TradeNavigate = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-[#080D11] via-[#0A1520] to-[#081017] text-white flex flex-col items-center py-20 px-4 min-h-screen">

      {/* ANIMATED BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#11C09C]/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#11C09C]/5 rounded-full blur-3xl animate-pulse-slower"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#11C09C]/8 rounded-full blur-3xl animate-ping-slow"></div>
      </div>

      {/* MAIN CARD */}
      <div
        className={`
          w-full max-w-6xl
          bg-gradient-to-br from-[#0A1114]/90 to-[#0A1820]/80
          backdrop-blur-2xl 
          rounded-3xl 
          p-8 md:p-12
          relative 
          border border-white/10
          shadow-2xl
          shadow-[#11C09C]/10
          transition-all duration-1000 ease-out
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          hover:shadow-[#11C09C]/20 hover:scale-[1.02]
          transform-gpu
        `}
      >
        {/* GLOW */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#11C09C]/5 to-transparent blur-sm"></div>

        {/* TITLE */}
        <div className="relative z-10">

          <h2 className="text-3xl md:text-5xl font-bold flex items-center gap-4 mb-2">
            <span className="text-[#11C09C] drop-shadow-[0_0_15px_#11C09C] animate-glow">
              가상 선물 거래
            </span>
            <span className="text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              연습 플랫폼
            </span>
          </h2>

          {/* SUBTITLE (YOUR PLATFORM) */}
          <p className="text-gray-300 mt-4 max-w-2xl leading-7 text-base md:text-lg font-light">
            본 플랫폼은 500,000 USDT의 모의 잔고로 암호화폐 선물 거래를 연습할 수 있는 
            실시간 페이퍼 트레이딩 환경을 제공합니다. 매일 100,000 USDT 보충 기능, 
            실시간 채팅, 리더보드 경쟁, 커뮤니티 게시판 등 다양한 기능을 제공합니다.
          </p>
        </div>

        {/* PLATFORM STATS (NOT CET) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 relative z-10">
          {[
            { value: "500,000 USDT", label: "초기 모의 잔고", color: "text-[#11C09C]" },
            { value: "100,000 USDT", label: "매일 재충전 가능", color: "text-[#11C09C]" },
            { value: "실시간", label: "빠른 WebSocket 시세", color: "text-white" },
            { value: "월간 리더보드", label: "상위 트레이더 보상", color: "text-[#11C09C]" },
          ].map((stat, index) => (
            <div
              key={index}
              className={`
                bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10
                hover:bg-white/10 hover:border-[#11C09C]/30 hover:scale-105
                transition-all duration-500 ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
                transform-gpu
              `}
              style={{ transitionDelay: `${150 * index}ms` }}
            >
              <p className={`text-2xl md:text-3xl font-bold ${stat.color} mb-2`}>
                {stat.value}
              </p>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* FLOATING ARROW BUTTON */}
        <div className="absolute right-6 top-6 md:right-8 md:top-8">
          <button
            onClick={() =>
              navigate("/tradingview", { state: { symbol: "BTCUSDT" } })
            }
            className={`
              group
              w-12 h-12 md:w-14 md:h-14
              bg-gradient-to-br from-[#11C09C]/20 to-[#11C09C]/10
              border border-[#11C09C]/40 
              backdrop-blur-xl 
              rounded-full 
              flex items-center justify-center
              shadow-[0_0_30px_rgba(17,192,156,0.3)]
              hover:shadow-[0_0_40px_rgba(17,192,156,0.6)]          
              hover:scale-110
              hover:bg-[#11C09C]/30
              transition-all duration-300 ease-out
              transform-gpu
              ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"}
            `}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#11C09C"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
            >
              <polyline points="7 17 17 7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </button>
        </div>
      </div>

      {/* CTA SECTION */}
      <div
        className={`
          text-center mt-20 relative z-10
          transition-all duration-1000 ease-out
          ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          지금 바로 모의 선물 거래를 시작하세요
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
          리스크 없이 암호화폐 선물 전략을 실습하고 월간 리더보드 경쟁에 참여해보세요.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() =>
              navigate("/tradingview", { state: { symbol: "BTCUSDT" } })
            }
            className="
              group px-8 py-4 rounded-2xl font-bold 
              bg-gradient-to-r from-[#11C09C] to-[#0D9E7F]
              text-black shadow-[0_0_25px_rgba(17,192,156,0.5)]
              hover:shadow-[0_0_35px_rgba(17,192,156,0.8)]
              hover:scale-105 transform-gpu transition-all duration-300 ease-out
              flex items-center gap-3
            "
          >
            거래 시작하기
            <svg
              width='20'
              height='20'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='group-hover:translate-x-1 transition-transform duration-300'
            >
              <polyline points='9 18 15 12 9 6' />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TradeNavigate;
