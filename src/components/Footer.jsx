import React, { useState, useEffect } from "react";
import { Twitter, Send, Github, Clapperboard, Megaphone, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentYear] = useState(new Date().getFullYear());
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

const handleNavigation = (item) => {
  const token = localStorage.getItem("token");

  if (item === "계정 관리") {

    // TOKEN CHECK
    if (!token) {
      Swal.fire({
        title: "로그인이 필요합니다",
        text: "계정 관리 페이지를 이용하려면 먼저 로그인해야 합니다.",
        icon: "warning",
        confirmButtonText: "로그인하기",
        confirmButtonColor: "#11C09C",
        background: "#0A0F14",
        color: "#fff",
      }).then(() => {
        navigate("/login");
      });

      return;
    }

    // IF TOKEN EXISTS
    navigate("/profile");
    return;
  }

  // OTHER ROUTES
  switch (item) {
    case "모의 선물 거래":
      navigate("/tradingview");
      break;
    case "리더보드":
      navigate("/leaderboard");
      break;
    case "트레이딩 차트":
      navigate("/tradingview");
      break;
    case "회사 소개":
      navigate("/aboutus");
      break;
    case "개인정보 처리방침":
      navigate("/privacy-policy");
      break;
    case "서비스 이용약관":
      navigate("/terms&conditions");
      break;
    case "문의하기":
      navigate("/contactus");
      break;

    default:
      break;
  }
};   

  return (
    <footer className="relative bg-gradient-to-b from-[#05080A] to-[#070D12] text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#11C09C]/5 to-transparent"></div>
        <div className="absolute top-1/3 right-10 w-64 h-64 bg-[#11C09C]/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#11C09C]/3 rounded-full blur-2xl animate-pulse-slower"></div>
      </div>

      {/* MAIN */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div
          className={`
            transition-all duration-1000 ease-out
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
        >

          {/* TOP GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

            {/* BRAND COLUMN */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-[#11C09C] to-[#0D9E7F] rounded-xl flex items-center justify-center shadow-lg shadow-[#11C09C]/20">
                  <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 12l10 5 10-5" />
                    <path d="M2 17l10 5 10-5" />
                  </svg>
                </div>

                <span className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  크립토엑스
                </span>
              </div>

              <p className="text-gray-400 mb-6 leading-relaxed">
                리스크 없이 암호화폐 선물 전략을 연습할 수 있는
                빠르고 안전한 모의거래 플랫폼입니다.
              </p>

              {/* SOCIAL ICONS */}
              {/* <div className="flex space-x-4">
                {[
                  { name: "Twitter", icon: <X size={20} />, color: "hover:bg-blue-500/20", url: "https://twitter.com" },
                  { name: "Telegram", icon: <Send size={20} />, color: "hover:bg-blue-400/20", url: "https://telegram.org" },
                  { name: "Discord", icon: <Megaphone size={20} />, color: "hover:bg-purple-500/20", url: "https://discord.com" },
                  { name: "GitHub", icon: <Github size={20} />, color: "hover:bg-gray-500/20", url: "https://github.com" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      w-12 h-12 bg-white/5 border border-white/10 rounded-xl 
                      flex items-center justify-center text-gray-400
                      hover:scale-110 hover:border-[#11C09C]/40 hover:text-white
                      transition-all duration-300 transform-gpu ${s.color}
                    `}
                    style={{ transitionDelay: `${i * 120}ms` }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div> */}
            </div>

            {/* PRODUCT COLUMN */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#11C09C] rounded-full"></span>
                제품
              </h3>

              <ul className="space-y-4">
                {[
                  "모의 선물 거래",
                  "리더보드",
                  "트레이딩 차트",
                
                  "계정 관리",
                ].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavigation(item)}
                      className="text-gray-400 hover:text-[#11C09C] hover:translate-x-2 transition inline-block"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* SUPPORT COLUMN */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#11C09C] rounded-full"></span>
                고객지원
              </h3>

              <ul className="space-y-4">
                {[
                  "회사 소개",
                  "개인정보 처리방침",
                  "서비스 이용약관",
                  "문의하기",
                ].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavigation(item)}
                      className="text-gray-400 hover:text-[#11C09C] hover:translate-x-2 transition inline-block"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* NEWSLETTER COLUMN */}
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#11C09C] rounded-full"></span>
                최신 소식 받기
              </h3>

              <p className="text-gray-400 mb-4">
                모의거래 업데이트 및 신규 기능 소식을 받아보세요.
              </p>

              {/* EMAIL INPUT */}
              <div className="relative">
                <input
                  type="email"
                  placeholder="이메일을 입력하세요"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400"
                />

                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#11C09C] rounded-lg flex items-center justify-center hover:bg-[#0D9E7F] transition">
                  <svg width="16" height="16" stroke="currentColor" fill="none" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9" />
                  </svg>
                </button>
              </div>

              {/* APP BUTTONS */}
              {/* <div className="flex space-x-3 pt-4">
                <button className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 hover:bg-white/10 transition">
                  앱 스토어
                </button>
                <button className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 hover:bg-white/10 transition">
                  플레이 스토어
                </button>
              </div> */}
            </div>
          </div>

          {/* BOTTOM */}
          <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row justify-between items-center gap-6">

            <p className="text-gray-400 text-sm">
              © {currentYear} 크립토엑스. 모든 권리 보유.
            </p>

            {/* ADDITIONAL NAVIGATION */}
            <div className="flex gap-6 text-sm">
              <button
                onClick={() => navigate("/privacy")}
                className="text-gray-400 hover:text-[#11C09C] transition"
              >
                개인정보 처리방침
              </button>
              <button
                onClick={() => navigate("/terms")}
                className="text-gray-400 hover:text-[#11C09C] transition"
              >
                이용약관
              </button>
              <button
                onClick={() => navigate("/contact")}
                className="text-gray-400 hover:text-[#11C09C] transition"
              >
                문의
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#11C09C]/50 to-transparent"></div>
    </footer>
  );
};

export default Footer;