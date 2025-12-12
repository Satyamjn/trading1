import { Settings } from "lucide-react";
import React, { useEffect, useState } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import { useNavigate } from "react-router-dom";

import { socket } from "../components/socket";
import axios from "axios";
import Slider from "react-slick";              // <-- ADD THIS

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export default function TradingPage() {
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([]);



  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [getbanner, setBanner] = useState([]);
  // ---------------- Fetch Banner API ----------------
  useEffect(() => {
    const fetchBannerData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}getBanner`
        );

        if (response.data.success === true) {
          setBanner(response.data.banners);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchBannerData(); // CALL HERE
  }, []);
  // ---------------- Slick Slider Settings ----------------
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 700,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false
  };
  // Load user + profile + old messages
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);

      // 🔥 1. Fetch Profile Image
      fetch(`${import.meta.env.VITE_API_URL}getUser_Profile`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("User Profile API:", data);

          if (data?.data) {
            setUser((prev) => ({
              ...prev,
              user_image: data.data.user_image
            }));
          }
        });

      // 🔥 2. Fetch OLD Messages
      fetch(`${import.meta.env.VITE_API_URL}getMessages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({})
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("OLD MESSAGES:", data);

          if (data?.status && Array.isArray(data.messages)) {
            setMessages(data.messages); // 🟢 Old messages loaded
          }
        })
        .catch((err) => console.log("❌ Error loading messages:", err));

    } else {
      setUser(null);
    }
  }, []);

  // Receive messages
  useEffect(() => {
    socket.on("receive-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });



    return () => {
      socket.off("receive-message");
      socket.off("online-users");
    };
  }, []);
  const sendChatMessage = () => {
    if (!chatMessage.trim()) return;

    const payload = {
      userId: user?._id,
      username: user?.name,
      message: chatMessage,
      time: new Date().toISOString(),
      avatar: `${import.meta.env.VITE_IMG_URL}${user?.user_image}`
    };

    socket.emit("send-message", payload);
    setChatMessage("");
  };

  const handleLogin = () => {
    localStorage.setItem("tradingview", window.location.pathname);
    navigate("/login");
  };

  const handleSend = () => {
    if (!user) return;
    console.log("Message:", message);
    setMessage("");
  };
  const toggleDropdown = (tab) => {
    setOpenDropdown(openDropdown === tab ? null : tab);
  };
  return (
    <div className="w-full min-h-screen bg-[#0B0E11] text-gray-200 flex flex-col">

      <div className="flex w-full gap-4 p-4 flex-col lg:flex-row">


        {/* ============= LEFT SIDE (70%) ============= */}



        <div className="w-full lg:w-[60%] flex flex-col gap-4 order-2 lg:order-none">

          <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39] h-55">

            {getbanner.length > 0 ? (
              <Slider
                {...settings}

              >

                {getbanner.map((item) => (
                  <div key={item._id}>



                    {/* IMAGE */}
                    <img
                      src={`${import.meta.env.VITE_IMG_URL}${item.imageUrl}`}
                      className="w-full h-44 object-cover rounded-xl 
                         transition-transform duration-500 group-hover:scale-105"
                    />







                  </div>
                ))}

              </Slider>
            ) : (
              <p className="text-gray-400 text-sm">Loading banners...</p>
            )}

          </div>


          {/* Notice + BBS */}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">


            {/* Notice */}
            <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39]">
              <h2 className="text-lg font-semibold mb-3">공지사항</h2>

              <div className="flex justify-between py-1 text-sm">
                <span>시스템 점검 안내</span>
                <span className="text-gray-400">2024-10-30</span>
              </div>

              <div className="flex justify-between py-1 text-sm">
                <span>신규 기능 업데이트</span>
                <span className="text-gray-400">2024-10-29</span>
              </div>

              <div className="flex justify-between py-1 text-sm">
                <span>이벤트 참여 안내</span>
                <span className="text-gray-400">2024-10-28</span>
              </div>
            </div>

            {/* BBS */}
            <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39]">
              <h2 className="text-lg font-semibold mb-3">게시판</h2>

              <div className="flex justify-between py-1 text-sm">
                <span>커뮤니티 규칙 안내</span>
                <span className="text-gray-400">2024-10-02</span>
              </div>

              <div className="flex justify-between py-1 text-sm">
                <span>자주 묻는 질문</span>
                <span className="text-gray-400">2024-10-02</span>
              </div>

              <div className="flex justify-between py-1 text-sm">
                <span>매수 신호</span>
                <span className="text-gray-400">2024-10-02</span>
              </div>
            </div>

          </div>


          {/* Current Price */}

          <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39]">
            <h2 className="text-lg font-semibold mb-3">현재 가격</h2>
            <div className="overflow-x-auto">

              <table className="w-full text-sm">
                <thead>
                  <tr className="text-gray-400 border-b border-[#2A2E39]">
                    <th className="pb-2 text-left">심볼</th>
                    <th className="pb-2 text-left">이름</th>
                    <th className="pb-2 text-left">현재 가격</th>
                    <th className="pb-2 text-left">이전 가격</th>
                    <th className="pb-2 text-left">지수</th>
                    <th className="pb-2 text-left">변동</th>
                    <th className="pb-2 text-left">변동률</th>
                    <th className="pb-2 text-left">최고가</th>
                    <th className="pb-2 text-left">최저가</th>
                    <th className="pb-2 text-left">거래량</th>
                  </tr>
                </thead>

                <tbody>
                  {/* BTC ROW */}
                  <tr className="border-b border-[#2A2E39]">
                    <td className="py-2 flex items-center gap-2">
                      <img src="https://cryptologos.cc/logos/bitcoin-btc-logo.png" className="w-5 h-5" />
                      BTC
                    </td>
                    <td>비트코인</td>
                    <td className="text-green-500 font-semibold">$45,000</td>
                    <td>$44,500</td>
                    <td>1</td>
                    <td className="text-green-500">+500</td>
                    <td className="text-green-500">+1.12%</td>
                    <td>$45,500</td>
                    <td>$43,000</td>
                    <td>1,200 BTC</td>
                  </tr>

                  {/* ETH ROW */}
                  <tr>
                    <td className="py-2 flex items-center gap-2">
                      <img src="https://cryptologos.cc/logos/ethereum-eth-logo.png" className="w-5 h-5" />
                      ETH
                    </td>
                    <td>이더리움</td>
                    <td className="text-green-500 font-semibold">$3,200</td>
                    <td>$3,150</td>
                    <td>2</td>
                    <td className="text-green-500">+50</td>
                    <td className="text-green-500">+1.69%</td>
                    <td>$3,250</td>
                    <td>$3,100</td>
                    <td>800 ETH</td>
                  </tr>
                </tbody>
              </table>
            </div>

          </div>



          {/* Profit + BUGS Ranking */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">


            {/* Profit Ranking */}
            <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39]">
              <h2 className="text-lg font-semibold mb-3">수익 랭킹</h2>

              {/* Header Row */}
              <div className="grid grid-cols-4 text-xs text-gray-400 mb-2">
                <span>순위</span>
                <span>사용자명</span>
                <span>국가</span>
                <span className="text-right">수익 (USDT)</span>
              </div>

              {/* Row 1 */}
              <div className="grid grid-cols-4 text-sm py-2 border-t border-[#2A2E39]">
                <span className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  사용자1
                </span>
                <span>xx</span>
                <span>🇮🇳</span>
                <span className="text-green-500 text-right">12,600.50 USDT</span>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-4 text-sm py-2 border-t border-[#2A2E39]">
                <span className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/women/65.jpg"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  사용자2
                </span>
                <span>us</span>
                <span>🇺🇸</span>
                <span className="text-green-500 text-right">12,700.75 USDT</span>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-4 text-sm py-2 border-t border-[#2A2E39]">
                <span className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/men/12.jpg"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  사용자3
                </span>
                <span>jp</span>
                <span>🇯🇵</span>
                <span className="text-green-500 text-right">10,000.25 USDT</span>
              </div>
            </div>

            {/* BUGS Ranking */}
            <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39]">
              <h2 className="text-lg font-semibold mb-3">BUGS 랭킹</h2>

              {/* Header Row */}
              <div className="grid grid-cols-4 text-xs text-gray-400 mb-2">
                <span>순위</span>
                <span>사용자명</span>
                <span>국가</span>
                <span className="text-right">BUGS</span>
              </div>

              {/* Row 1 */}
              <div className="grid grid-cols-4 text-sm py-2 border-t border-[#2A2E39]">
                <span className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/women/11.jpg"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  사용자1
                </span>
                <span>xx</span>
                <span>🇮🇳</span>
                <span className="text-green-500 text-right">15,200.50</span>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-4 text-sm py-2 border-t border-[#2A2E39]">
                <span className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/men/77.jpg"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  사용자2
                </span>
                <span>us</span>
                <span>🇺🇸</span>
                <span className="text-green-500 text-right">12,800.75</span>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-4 text-sm py-2 border-t border-[#2A2E39]">
                <span className="flex items-center gap-2">
                  <img
                    src="https://randomuser.me/api/portraits/women/22.jpg"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  사용자3
                </span>
                <span>jp</span>
                <span>🇯🇵</span>
                <span className="text-green-500 text-right">10,500.25</span>
              </div>
            </div>
          </div>


        </div>

        {/* ============= RIGHT SIDE  ============= */}
        <div className="w-full lg:w-[60%] flex flex-col lg:grid lg:grid-cols-2 gap-4 order-1 lg:order-none">


          {/* Fear and grid index */}

          <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39]">

            {/* Human Indicator */}
            <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39] text-gray-200">

              {/* TITLE */}
              <h3 className="text-md font-semibold mb-1">인간 지표</h3>
              <p className="text-[11px] text-gray-400 mb-4">
                GamBlink 내 모의 투자 비율을 직관적으로 보여줍니다.
              </p>

              {/* COINS ROW */}
              <div className="flex items-center gap-6 mb-4">
                {/* Bitcoin */}
                <div className="flex items-center gap-2">
                  <span className="text-xl">🟡</span>
                  <span className="text-sm font-medium">비트코인</span>
                </div>

                {/* Ethereum */}
                <div className="flex items-center gap-2">
                  <span className="text-xl">🌙</span>
                  <span className="text-sm font-medium">이더리움</span>
                </div>
              </div>

              {/* ========================== BARS ============================= */}

              {/* BITCOIN BAR */}
              <div className="w-full h-[10px] bg-[#2A2E39] rounded-full overflow-hidden mb-2">
                <div className="flex h-full">
                  <div style={{ width: "32%" }} className="bg-green-500"></div>
                  <div style={{ width: "71%" }} className="bg-red-500"></div>
                </div>
              </div>

              {/* BTC labels */}
              <div className="flex justify-between text-[11px] mb-4">
                <span className="text-green-400">매수 (32%)</span>
                <span className="text-red-400">매도 (71%)</span>
              </div>
            </div>

            {/* Fear & Greed Index */}
            <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39] text-gray-200 mt-4">
              <h3 className="text-md font-semibold mb-2">공포 & 탐욕 지수</h3>

              <div className="flex justify-center">
                <ReactSpeedometer
                  width={260}
                  height={160}
                  maxValue={100}
                  value={90}
                  needleHeightRatio={0.7}
                  needleColor="white"
                  textColor="white"
                  currentValueText="90"
                  valueTextFontSize="22px"
                  ringWidth={22}
                  segments={5}
                  segmentColors={[
                    "#3CB371",
                    "#9ACD32",
                    "#FFD700",
                    "#FF8C00",
                    "#FF4500"
                  ]}
                />
              </div>

              <div className="flex justify-between text-xs px-2 mt-1">
                <span className="text-green-400">극심한 공포</span>
                <span className="text-red-400">극심한 탐욕</span>
              </div>
            </div>

          </div>


          <div className="bg-[#14181D] p-3 rounded-lg border border-[#2A2E39] text-gray-200 w-full h-52">

            {/* ===================== TOP ROW ===================== */}
            <div className="flex items-center justify-between ">

              {/* PROFILE LEFT */}
              <div className="flex items-center gap-2">
                <img
                  src="https://i.pravatar.cc/40"
                  alt="profile"
                  className="w-9 h-9 rounded-full"
                />

                <div>
                  <h3 className="text-xs font-semibold leading-tight">닉네임</h3>
                  <p className="text-[10px] text-gray-400 leading-tight">master6</p>
                </div>
              </div>

              {/* WALLET BTN */}
              <div className="text-right leading-tight">
                <div className="flex items-center gap-1 justify-end">
                  <span className="text-[10px] text-gray-300">지갑</span>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </div>
                <span className="text-green-400 text-[10px]">연결됨</span>
              </div>
            </div>

            {/* ===================== BALANCES ===================== */}
            <div className="flex justify-between text-xs px-1 mb-2">
              <div>
                <p className="text-[10px] text-gray-400">USDT</p>
                <p className="text-red-400 text-[11px] leading-tight">100.00 / 500.00</p>
              </div>

              <div>
                <p className="text-[10px] text-gray-400">버그</p>
                <p className="text-red-400 text-[11px] leading-tight">0.0000</p>
              </div>
            </div>

            {/* ===================== TABS WITH DROPDOWNS ===================== */}
            <div className="mt-2 flex items-center justify-between text-xs bg-[#0D1117] px-2 py-4 rounded-md relative">

              {/* USDT */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("usdt")}
                  className="px-2 py-1 text-gray-400 hover:text-white"
                >
                  USDT ⌄
                </button>

                {openDropdown === "usdt" && (
                  <div className="absolute left-0 mt-1 bg-[#1A1F25] border border-[#2A2E39] rounded-md w-28 p-1 text-xs z-10">
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">입금</p>
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">출금</p>
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">거래 내역</p>
                  </div>
                )}
              </div>

              {/* BUGS */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("bugs")}
                  className="px-2 py-1 text-gray-400 hover:text-white"
                >
                  BUGS ⌄
                </button>

                {openDropdown === "bugs" && (
                  <div className="absolute left-0 mt-1 bg-[#1A1F25] border border-[#2A2E39] rounded-md w-28 p-1 text-xs z-10">
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">변환</p>
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">교환</p>
                  </div>
                )}
              </div>

              {/* ITEM */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("item")}
                  className="px-2 py-1 text-gray-400 hover:text-white"
                >
                  ITEM ⌄
                </button>

                {openDropdown === "item" && (
                  <div className="absolute left-0 mt-1 bg-[#1A1F25] border border-[#2A2E39] rounded-md w-28 p-1 text-xs z-10">
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">아이템 구매</p>
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">내 아이템</p>
                  </div>
                )}
              </div>

              {/* Mypage */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown("mypage")}
                  className="px-2 py-1 text-gray-400 hover:text-white"
                >
                  마이페이지 ⌄
                </button>

                {openDropdown === "mypage" && (
                  <div className="absolute right-0 mt-1 bg-[#1A1F25] border border-[#2A2E39] rounded-md w-28 p-1 text-xs z-10">
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">프로필</p>
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">설정</p>
                    <p className="hover:bg-[#232A33] px-2 py-1 rounded">로그아웃</p>
                  </div>
                )}
              </div>

            </div>
          </div>


          {/* Latest News */}
          <div className="bg-[#14181D] p-2 rounded-lg border border-[#2A2E39] text-gray-200 w-full">

            <h2 className="text-lg font-semibold mb-3">Latest News</h2>

            {/* News Item 1 */}
            <div className="flex items-start gap-3 mb-4">
              {/* Blue dot */}
              <div className="w-2 h-2 rounded-full mt-1 bg-[#1A73E8]"></div>

              {/* Text + Line */}
              <div className="border-l border-gray-700 pl-3">
                <p className="text-sm font-semibold">
                  트론트 2.0 … 중대한 상승과 고래의 거래 전망
                </p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  중국 등 대다수 아시아주도증은 국가 경제적 다지…
                  팬스토인브롤러 변화로 국제적인 상승세 일자리…
                </p>
              </div>

              {/* Time */}
              <span className="text-[11px] text-gray-500 whitespace-nowrap">
                3분전
              </span>
            </div>

            {/* News Item 2 */}
            <div className="flex items-start gap-3">
              {/* Red dot */}
              <div className="w-2 h-2 rounded-full mt-1 bg-red-500"></div>

              {/* Text + Line */}
              <div className="border-l border-gray-700 pl-3">
                <p className="text-sm font-semibold">
                  대중의 이어 성장도 불러 온 공시들… 경제 예…
                </p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  일부 주요국가 발표자료를 살펴보면, 시장의 전반…
                  상당한 변동성과 추가적 분석을 위한 “확인 요청”…
                </p>
              </div>

              {/* Time */}
              <span className="text-[11px] text-gray-500 whitespace-nowrap">
                28분전
              </span>
            </div>

          </div>



          {/* Chat Box */}
          {/* Chat Box */}
          <div className="bg-[#14181D] p-4 rounded-lg border border-[#2A2E39] flex flex-col 
h-[400px] sm:h-[500px] lg:h-[600px] lg:-mt-68 overflow-hidden">

            {!user ? (
              <>
                <p className="text-gray-400 text-sm">채팅을 하려면 로그인하세요</p>

                <div className="mt-auto flex gap-2">
                  <button
                    onClick={handleLogin}
                    className="bg-green-600 px-4 py-2 rounded-lg text-white"
                  >
                    로그인
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* ---------------- HEADER ---------------- */}
                <div className="px-4 py-2 border-b border-[#1F242C] flex justify-between">
                  <div className="text-white text-sm">Global Chat</div>

                  {!user ? (
                    <button
                      onClick={() => navigate("/login")}
                      className="text-blue-400 text-xs"
                    >
                      로그인
                    </button>
                  ) : (
                    <span className="text-green-400 text-xs">
                      Login: {user.uniqueName}
                    </span>
                  )}
                </div>

                {/* ---------------- MESSAGES ---------------- */}
                <div className="flex-1 overflow-y-auto space-y-3 mt-2 pr-1">

                  {messages.map((msg, index) => (
                    <div key={index} className="flex items-start gap-3">

                      <img
                        src={msg.avatar || "https://i.pravatar.cc/40"}
                        className="w-10 h-10 rounded-full border border-[#2A2E39]"
                      />

                      <div>
                        <div className="text-white font-semibold text-sm">{msg.username}</div>

                        <div className="bg-[#1A1D22] text-gray-200 px-4 py-2 rounded-xl max-w-[220px] mt-1">
                          {msg.message}
                        </div>

                        <div className="text-gray-500 text-[10px] mt-1">
                          {new Date(msg.time).toLocaleTimeString()}
                        </div>
                      </div>

                    </div>
                  ))}

                </div>

                {/* ---------------- INPUT ---------------- */}
                <div className="mt-3 flex gap-2">
                  <input
                    className="flex-1 bg-[#0B0E11] border border-[#2A2E39] p-2 rounded-lg text-sm"
                    placeholder="메시지를 입력하세요..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                  />
                  <button
                    onClick={sendChatMessage}
                    className="bg-green-600 px-4 rounded-lg text-white"
                  >
                    보내기
                  </button>
                </div>
              </>
            )}
          </div>



        </div>

      </div>

    </div>
  );
}