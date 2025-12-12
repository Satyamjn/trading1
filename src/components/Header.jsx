// import {
//   Search,
//   Settings,
//   Bell,
//   ChevronDown,
//   TrendingUp,
//   Trophy,
//   User,
//   History,
//   Menu,
//   X,
// } from "lucide-react";

// import { useNavigate, useLocation } from "react-router-dom";
// import { useState, useEffect, useRef } from "react";
// import Swal from "sweetalert2";

// const Button = ({ children, className = "", variant = "primary", ...props }) => {
//   const baseStyles =
//     "px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base";

//   const variants = {
//     primary:
//       "bg-gradient-to-r from-[#11C09C] to-[#0D9E7F] text-black shadow-lg shadow-[#11C09C]/30 hover:shadow-[#11C09C]/50",
//     outline:
//       "border border-[#11C09C] text-[#11C09C] hover:bg-[#11C09C]/10 backdrop-blur-sm",
//     secondary:
//       "bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm",
//   };

//   return (
//     <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
//       {children}
//     </button>
//   );
// };

// export const Header = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [isScrolled, setIsScrolled] = useState(false); 
//   const [activeTab, setActiveTab] = useState("");
//   const [user, setUser] = useState(null);
//   const [showProfile, setShowProfile] = useState(false);
//   const [showSettings, setShowSettings] = useState(false);
//   const [mobileMenu, setMobileMenu] = useState(false);

//   const profileRef = useRef(null);
//   const settingsRef = useRef(null);

//   // 🔥 FIXED: Update user balance function
//   const updateUserBalance = async () => {
//     try {
//       const token = localStorage.getItem("token");
      
//       if (!token) {
//         console.error("No token found");
//         return;
//       }

//       const res = await fetch(`${import.meta.env.VITE_API_URL}getUser_Profile`, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await res.json();
      
//       if (data.result === "true" && data.data) {
//         // Update localStorage with correct spelling "blance"
//         const updatedUser = {
//           ...JSON.parse(localStorage.getItem("user") || "{}"),
//           blance: data.data.blance,
//           email: data.data.email,
//           name: data.data.name || JSON.parse(localStorage.getItem("user") || "{}").name || "User",
//           uniqueName: data.data.uniqueName,
//           lastRefillAt: data.data.lastRefillAt,
//           avatar: JSON.parse(localStorage.getItem("user") || "{}").avatar || null,
//         };
        
//         localStorage.setItem("user", JSON.stringify(updatedUser));
        
//         // 🔥 Update React state
//         setUser(updatedUser);
        
//         // Dispatch event for other components
//         window.dispatchEvent(new Event("auth-change"));
        
//         console.log("Balance updated:", updatedUser.blance);
//       }
//     } catch (error) {
//       console.error("Failed to update user balance:", error);
//     }
//   };

//   // 🔥 FIXED: Refill balance function
//   const refillBalance = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         Swal.fire({
//           icon: "error",
//           title: "Error",
//           text: "Please login again",
//           confirmButtonColor: "#11C09C",
//         });
//         return;
//       }

//       const res = await fetch(`${import.meta.env.VITE_API_URL}refillBalance`, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await res.json();

//       if (res.status === 400 && data.message === "You already claimed today's refill.") {
//         Swal.fire({
//           icon: "warning",
//           title: "Refill Failed",
//           text: "You already claimed today's refill.",
//           confirmButtonColor: "#11C09C",
//         });
//         return;
//       }

//       if (!res.ok) {
//         throw new Error(data.message || "Refill failed");
//       }

//       Swal.fire({
//         icon: "success",
//         title: "Success!",
//         text: data.message || "Balance refilled successfully!",
//         confirmButtonColor: "#11C09C",
//       });

//       // 🔥 Update balance immediately
//       await updateUserBalance();

//     } catch (err) {
//       console.error("Refill error:", err);
//       Swal.fire({
//         icon: "error",
//         title: "Error",
//         text: err.message || "Something went wrong.",
//         confirmButtonColor: "#11C09C",
//       });
//     }
//   };
  
//   useEffect(() => {
//     const saved = localStorage.getItem("user");
//     if (saved) {
//       try {
//         setUser(JSON.parse(saved));
//       } catch (e) {
//         console.error("Error parsing user data:", e);
//         localStorage.removeItem("user");
//         localStorage.removeItem("token");
//       }
//     }
//   }, []);

//   useEffect(() => {
//     const updateUser = () => {
//       const saved = localStorage.getItem("user");
//       if (saved) {
//         try {
//           setUser(JSON.parse(saved));
//         } catch (e) {
//           console.error("Error parsing user data:", e);
//         }
//       } else {
//         setUser(null);
//       }
//       setShowProfile(false);
//       setShowSettings(false);
//     };

//     window.addEventListener("auth-change", updateUser);
//     return () => window.removeEventListener("auth-change", updateUser);
//   }, []);

//   useEffect(() => {
//     const path = location.pathname;

//     if (path.includes("/tradingview")) setActiveTab("market");
//     else if (path.includes("/leaderboard")) setActiveTab("leaderboard");
//     else if (path.includes("/order-history")) setActiveTab("orders");
//     else setActiveTab("");

//     setShowProfile(false);
//     setShowSettings(false);
//   }, [location]);

//   useEffect(() => {
//     const scrollHandler = () => setIsScrolled(window.scrollY > 10);
//     window.addEventListener("scroll", scrollHandler);
//     return () => window.removeEventListener("scroll", scrollHandler);
//   }, []);

//   useEffect(() => {
//     const handleOutside = (e) => {
//       if (!profileRef.current?.contains(e.target)) setShowProfile(false);
//       if (!settingsRef.current?.contains(e.target)) setShowSettings(false);
//     };
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, []);

//   const navItems = [
//     { key: "market", label: "트레이딩뷰", icon: <TrendingUp className="h-4 w-4" />, path: "/tradingview" },
//     { key: "leaderboard", label: "리더보드", icon: <Trophy className="h-4 w-4" />, path: "/leaderboard" },
//     { key: "orders", label: "주문 내역", icon: <History className="h-4 w-4" />, path: "/order-history" },
//   ];

//   // 🔥 Real-time auto update (every 5 sec)
// useEffect(() => {
//   const interval = setInterval(() => {
//     updateUserBalance();
//   }, 5000); // 5 seconds

//   return () => clearInterval(interval);
// }, []);

//   const logout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     setUser(null);
//     window.dispatchEvent(new Event("auth-change"));
//     navigate("/login");
//   };


//   return (
//     <>
//       <header
//         className={`fixed top-0 left-0 right-0 z-50 
//           bg-gradient-to-r from-[#080D11]/95 to-[#0A1520]/95 
//           backdrop-blur-xl border-b transition-all duration-500
//           ${isScrolled ? "border-white/10 shadow-2xl shadow-[#11C09C]/10" : "border-transparent"}
//           px-3 sm:px-4 md:px-6 lg:px-10 py-3 sm:py-4
//         `}
//       >
//         <div className="flex items-center w-full justify-between">
//           {/* LEFT SIDE */}
//           <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
//             {/* MOBILE MENU BUTTON */}
//             <button
//               className="md:hidden text-white flex-shrink-0"
//               onClick={() => setMobileMenu(!mobileMenu)}
//             >
//               {mobileMenu ? <X size={24} className="sm:w-7 sm:h-7" /> : <Menu size={24} className="sm:w-7 sm:h-7" />}
//             </button>

//             {/* LOGO */}
//             <div onClick={() => navigate("/")} className="flex items-center gap-2 sm:gap-3 cursor-pointer flex-shrink-0">
//               <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-gradient-to-br from-[#11C09C] to-[#0D9E7F] rounded-xl flex items-center justify-center shadow-lg">
//                 <span className="font-bold text-black text-sm sm:text-base md:text-lg">C</span>
//               </div>
//               <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-white whitespace-nowrap">크립토엑스</h1>
//             </div>

//             {/* DESKTOP NAV */}
//             <nav className="hidden md:flex items-center gap-1 ml-4 lg:ml-6">
//               {navItems.map((item) => (
//                 <button
//                   key={item.key}
//                   onClick={() => navigate(item.path)}
//                   className={`
//                     flex items-center gap-2 px-3 lg:px-4 py-2 lg:py-3 rounded-xl transition-all whitespace-nowrap
//                     ${activeTab === item.key
//                       ? "bg-[#11C09C]/20 text-[#11C09C] border border-[#11C09C]/30"
//                       : "text-gray-300 hover:text-white hover:bg-white/5"
//                     }
//                   `}
//                 >
//                   {item.icon}
//                   <span className="text-xs lg:text-sm">{item.label}</span>
//                 </button>
//               ))}
//             </nav>
//           </div>

//           {/* RIGHT SIDE */}
//           <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
//             {/* SEARCH - Hidden on extra small mobile */}
//             <div className="relative hidden sm:block">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="검색..."
//                 className="pl-10 pr-4 py-2 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-white 
//                   w-32 sm:w-40 md:w-48 lg:w-56 text-sm"
//               />
//             </div>

//             {/* Bell - Hidden on mobile */}
//             <button className="p-2 sm:p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hidden sm:block">
//               <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
//             </button>

//             {/* LOGIN BUTTONS */}
//             {!user && (
//               <div className="hidden sm:flex items-center gap-2 md:gap-3">
//                 <Button variant="outline" onClick={() => navigate("/login")} className="text-xs md:text-sm px-3 sm:px-4">
//                   로그인
//                 </Button>
//                 <Button variant="primary" onClick={() => navigate("/signup")} className="text-xs md:text-sm px-3 sm:px-4">
//                   가입
//                 </Button>
//               </div>
//             )}

//             {/* USER PROFILE */}
//             {user && (
//               <div className="relative" ref={profileRef}>
//                 <div
//                   onClick={() => setShowProfile((p) => !p)}
//                   className="flex items-center gap-1 sm:gap-2 cursor-pointer"
//                 >
//                   <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full overflow-hidden bg-[#0A1520] border border-[#11C09C] flex items-center justify-center flex-shrink-0">
//                     {user.avatar ? (
//                       <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
//                     ) : (
//                       <User className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-[#11C09C]" />
//                     )}
//                   </div>

//                   <ChevronDown
//                     className={`h-3 w-3 sm:h-4 sm:w-4 text-white transition ${showProfile ? "rotate-180" : ""} hidden sm:block`}
//                   />
//                 </div>

//                 {showProfile && ( 
//                   <div className="absolute right-0 mt-2 sm:mt-3 bg-[#0F1316] border border-white/10 rounded-xl w-48 sm:w-56 md:w-64 p-3 sm:p-4 shadow-xl">

//                     {/* USER INFO */}
//                     <p className="text-white font-semibold text-sm sm:text-base">{user.name || "User"}</p>
//                     <p className="text-gray-400 text-xs mb-2 sm:mb-3 truncate">{user.email}</p>

//                     {/* 🔥 WALLET BALANCE SECTION - Fixed spelling "blance" */}
//                     <div className="bg-white/5 border border-white/10 rounded-lg p-2 sm:p-3 mb-2 sm:mb-3 backdrop-blur-sm">
//                       <div className="flex items-center justify-between">
//                         <span className="text-gray-300 text-xs sm:text-sm">총 자산</span>
//                         <span className="text-[#11C09C] font-semibold text-xs sm:text-sm">
//                           {/* 🔥 Using "blance" instead of "balance" */}
//                           {user.blance ? `${user.blance.toLocaleString()} USDT` : "0.00 USDT"}
//                         </span>
//                       </div>

//                       <button
//                         onClick={refillBalance}
//                         className="mt-2 sm:mt-3 w-full py-1.5 sm:py-2 rounded-lg bg-[#11C09C]/10 
//                           text-[#11C09C] hover:bg-[#11C09C]/20 transition text-xs sm:text-sm"
//                       >
//                         다시 메우다
//                       </button>
//                     </div>

//                     {/* PROFILE BUTTON */}
//                     <button
//                       onClick={() => navigate("/profile")}
//                       className="w-full py-1.5 sm:py-2 rounded-lg mb-1.5 sm:mb-2 bg-[#11C09C]/10 
//                         text-[#11C09C] hover:bg-[#11C09C]/20 transition text-xs sm:text-sm"
//                     >
//                       프로필 보기
//                     </button>        

//                     {/* LOGOUT */}
//                     <button
//                       onClick={logout}
//                       className="w-full bg-red-500/10 text-red-400 py-1.5 sm:py-2 rounded-lg 
//                         hover:bg-red-500/20 text-xs sm:text-sm"
//                     >
//                       로그아웃
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* MOBILE DROPDOWN NAVIGATION */}
//         {mobileMenu && (
//           <nav className="md:hidden mt-4 bg-black/20 border border-white/10 rounded-xl p-3 sm:p-4 space-y-2 sm:space-y-3">
//             {/* Search Mobile */}
//             <div className="relative mb-3 sm:mb-4">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="검색..."
//                 className="pl-10 pr-4 py-2.5 sm:py-3 bg-white/5 border border-white/10 rounded-xl text-white w-full text-sm"
//               />
//             </div>

//             {/* NAV ITEMS */}
//             {navItems.map((item) => (
//               <button
//                 key={item.key}
//                 onClick={() => {
//                   navigate(item.path);
//                   setMobileMenu(false);
//                 }}
//                 className={`
//                   w-full flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base
//                   ${activeTab === item.key
//                     ? "bg-[#11C09C]/20 text-[#11C09C] border border-[#11C09C]/30"
//                     : "text-gray-300 hover:bg-white/5"
//                   }
//                 `}
//               >
//                 {item.icon}
//                 <span>{item.label}</span>
//               </button>
//             ))}

//             {/* LOGIN / LOGOUT for mobile */}
//             {!user && (
//               <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4">
//                 <Button variant="outline" className="w-full text-xs sm:text-sm py-2" onClick={() => navigate("/login")}>
//                   로그인
//                 </Button>
//                 <Button variant="primary" className="w-full text-xs sm:text-sm py-2" onClick={() => navigate("/signup")}>
//                   가입
//                 </Button>
//               </div>
//             )}

//             {/* User menu for mobile */}
//             {user && (
//               <div className="mt-3 sm:mt-4 space-y-2">
//                 <div className="flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-white/5 rounded-xl">
//                   <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden bg-[#0A1520] border border-[#11C09C] flex items-center justify-center">
//                     {user.avatar ? (
//                       <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
//                     ) : (
//                       <User className="h-4 w-4 sm:h-5 sm:w-5 text-[#11C09C]" />
//                     )}
//                   </div>
//                   <div>
//                     <p className="text-white font-semibold text-sm sm:text-base">{user.name || "User"}</p>
//                     <p className="text-gray-400 text-xs truncate">{user.email}</p>
//                   </div>
//                 </div>

//                 {/* Mobile Balance Display */}
//                 <div className="bg-white/5 border border-white/10 rounded-lg p-3 sm:p-4">
//                   <div className="flex items-center justify-between">
//                     <span className="text-gray-300 text-sm">총 자산</span>
//                     <span className="text-[#11C09C] font-semibold text-sm">
//                       {user.blance ? `${user.blance.toLocaleString()} USDT` : "0.00 USDT"}
//                     </span>
//                   </div>
                  
//                   <button
//                     onClick={() => {
//                       refillBalance();
//                       setMobileMenu(false);
//                     }}
//                     className="mt-3 w-full py-2 rounded-lg bg-[#11C09C]/10 
//                       text-[#11C09C] hover:bg-[#11C09C]/20 transition text-sm"
//                   >
//                     다시 메우다
//                   </button>
//                 </div>

//                 <button
//                   onClick={() => {
//                     navigate("/profile");
//                     setMobileMenu(false);
//                   }}
//                   className="w-full py-2.5 sm:py-3 rounded-lg bg-[#11C09C]/10 text-[#11C09C] hover:bg-[#11C09C]/20 text-sm sm:text-base"
//                 >
//                   프로필 보기
//                 </button>

//                 <button
//                   onClick={logout}
//                   className="w-full py-2.5 sm:py-3 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm sm:text-base"
//                 >
//                   로그아웃
//                 </button>
//               </div>
//             )}
//           </nav>
//         )}
//       </header>

//       <div className="h-16 sm:h-20" />
//     </>
//   );
// };





import {
  Search,
  Bell,
  ChevronDown,
  TrendingUp,
  Trophy,
  User,
  History,
  Menu,
  X,
  Users,
} from "lucide-react";

import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useRef, useContext } from "react";
import { UserContext } from "./UserContext";


const Button = ({ children, className = "", variant = "primary", ...props }) => {
  const baseStyles =
    "px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm sm:text-base";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#11C09C] to-[#0D9E7F] text-black shadow-lg shadow-[#11C09C]/30 hover:shadow-[#11C09C]/50",
    outline:
      "border border-[#11C09C] text-[#11C09C] hover:bg-[#11C09C]/10 backdrop-blur-sm",
    secondary:
      "bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, refillBalance, logout, updateUserBalance } = useContext(UserContext);
const localUser = JSON.parse(localStorage.getItem("user"));

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    const path = location.pathname;

    if (path.includes("/tradingview")) setActiveTab("market");
    else if (path.includes("/leaderboard")) setActiveTab("leaderboard");
    else if (path.includes("/order-history")) setActiveTab("orders");
    else if (path.includes("/community")) setActiveTab("community");
    else setActiveTab("");

    setShowProfile(false);
  }, [location]);

  useEffect(() => {
    const scrollHandler = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (!profileRef.current?.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  // User context ko null karo
  logout(); 
  
  // ChatBox ko reset karne ke liye page reload
  window.location.reload();
};

  const navItems = [
      { key: "market", label: "모의투자", icon: <TrendingUp className="h-4 w-4" />, path: "/tradingview" },
      { key: "leaderboard", label: "리더보드", icon: <Trophy className="h-4 w-4" />, path: "/leaderboard" },
      { key: "orders", label: "주문 내역", icon: <History className="h-4 w-4" />, path: "/order-history" },
      { key: "community", label: "지역 사회", icon: <Users className="h-4 w-4" />, path: "/community" },
  ];




  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 
        bg-gradient-to-r from-[#080D11]/95 to-[#0A1520]/95 
        backdrop-blur-xl border-b transition-all duration-500
        ${isScrolled ? "border-white/10 shadow-2xl shadow-[#11C09C]/10" : "border-transparent"}
        px-3 sm:px-4 md:px-6 lg:px-10 py-3 sm:py-4`}
      >
        <div className="flex items-center w-full justify-between">
          
          {/* LEFT */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
            <button
              className="md:hidden text-white flex-shrink-0"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* LOGO */}
            <div onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-gradient-to-br from-[#11C09C] to-[#0D9E7F] rounded-xl flex items-center justify-center shadow-lg">
                <span className="font-bold text-black text-lg">C</span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white whitespace-nowrap">크립토엑스</h1>
            </div>

            {/* NAV */}
            <nav className="hidden md:flex items-center gap-2 ml-6">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all 
                    ${activeTab === item.key
                      ? "bg-[#11C09C]/20 text-[#11C09C] border border-[#11C09C]/30"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 md:gap-4">

            {/* SEARCH */}
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="검색..."
                className="pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white w-40 md:w-56 text-sm"
              />
            </div>

            {/* BELL */}
            <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hidden sm:block">
              <Bell />
            </button>

            {/* LOGIN BUTTONS */}
            {!user && (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="outline" onClick={() => navigate("/login")}>
                  로그인
                </Button>
                <Button variant="primary" onClick={() => navigate("/signup")}>
                  가입
                </Button>
              </div>
            )}

            {/* USER PROFILE DROPDOWN */}
            {user && (
              <div className="relative" ref={profileRef}>
                <div onClick={() => setShowProfile((p) => !p)} className="flex items-center gap-2 cursor-pointer">
                  
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-[#0A1520] border border-[#11C09C] flex items-center justify-center">
                    {user.avatar ? (
                      <img src={user.avatar} className="w-full h-full object-cover" />
                    ) : (
                      <User className="text-[#11C09C]" />
                    )}
                  </div>

                  <ChevronDown className={`text-white transition ${showProfile ? "rotate-180" : ""}`} />
                </div>

                {showProfile && (
                  <div className="absolute right-0 mt-3 bg-[#0F1316] border border-white/10 rounded-xl w-56 p-4 shadow-xl">
                    
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-xs truncate">{user.email}</p>

                    {/* BALANCE */}
                    <div className="bg-white/5 border border-white/10 rounded-lg p-3 mt-3">
                      <div className="flex justify-between">
                        <span className="text-gray-300 text-sm">총 자산</span>
                        <span className="text-[#11C09C] font-semibold">
                          {user.blance ? `${user.blance.toLocaleString()} USDT` : "0.00 USDT"}
                        </span>
                      </div>

                      <button
                        onClick={refillBalance}
                        className="mt-3 w-full py-2 rounded-lg bg-[#11C09C]/10 text-[#11C09C] hover:bg-[#11C09C]/20 text-sm"
                      >
                        다시 메우다
                      </button>
                    </div>

                    <button
                      onClick={() => navigate("/profile")}
                      className="w-full py-2 mt-3 rounded-lg bg-[#11C09C]/10 text-[#11C09C] hover:bg-[#11C09C]/20 text-sm"
                    >
                      프로필 보기
                    </button>

                    <button
onClick={handleLogout}
                      className="w-full py-2 mt-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm"
                    >
                      로그아웃
                    </button>

                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenu && (
          <nav className="md:hidden mt-4 bg-black/20 border border-white/10 rounded-xl p-4 space-y-3">

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="검색..."
                className="pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white w-full text-sm"
              />
            </div>

            {/* NAV BUTTONS */}
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  navigate(item.path);
                  setMobileMenu(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm
                ${activeTab === item.key ? 
                  "bg-[#11C09C]/20 text-[#11C09C]" : "text-gray-300 hover:bg-white/5"}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}

            {!user && (
              <div className="flex gap-3 mt-4">
                <Button variant="outline" className="w-full" onClick={() => navigate("/login")}>
                  로그인
                </Button>
                <Button variant="primary" className="w-full" onClick={() => navigate("/signup")}>
                  가입
                </Button>
              </div>
            )}

            {/* MOBILE PROFILE */}
            {user && (
              <div className="space-y-3">

                <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-[#11C09C]">
                    {user.avatar ? (
                      <img src={user.avatar} className="w-full h-full object-cover" />
                    ) : (
                      <User className="text-[#11C09C]" />
                    )}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-xs truncate">{user.email}</p>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300 text-sm">총 자산</span>
                    <span className="text-[#11C09C] font-semibold">
                      {user.blance ? `${user.blance.toLocaleString()} USDT` : "0.00 USDT"}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      refillBalance();
                      setMobileMenu(false);
                    }}
                    className="mt-3 w-full py-2 rounded-lg bg-[#11C09C]/10 text-[#11C09C] hover:bg-[#11C09C]/20 text-sm"
                  >
                    다시 메우다
                  </button>
                </div>

                <button
                  onClick={() => {
                    navigate("/profile");
                    setMobileMenu(false);
                  }}
                  className="w-full py-3 rounded-lg bg-[#11C09C]/10 text-[#11C09C] hover:bg-[#11C09C]/20 text-sm"
                >
                  프로필 보기
                </button>

                <button
                  onClick={logout}
                  className="w-full py-3 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm"
                >
                  로그아웃
                </button>

              </div>
            )}

          </nav>
        )}
      </header>

      <div className="h-20" />
    </>
  );
};
