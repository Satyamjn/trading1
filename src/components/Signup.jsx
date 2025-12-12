// Signup.jsx
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Signup() {
   const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSignup = async () => {
    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Missing Fields",
        text: "Please enter Email and Password!",
        background: "#0f1516",
        color: "white",
        confirmButtonColor: "#11C09C",
      });
      return;
    }
  
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}signup`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res?.data?.result === "true") {
        Swal.fire({
          icon: "success",
          title: "Signup Successful!",
          text: "Redirecting...",
          timer: 1500,
          showConfirmButton: false,
          background: "#0f1516",
          color: "white",
        });

        // -------- SAVE TOKEN --------
        localStorage.setItem("token", res.data.token);

        // -------- SAVE ONLY REQUIRED USER FIELDS --------
        const userData = {
          _id: res.data.data._id,
          email: res.data.data.email,
          user_status: res.data.data.user_status,
          active_status: res.data.data.active_status,
          userType: res.data.data.userType,
          blance: res.data.data.blance,
          uniqueName: res.data.data.uniqueName,
        };

        localStorage.setItem("user", JSON.stringify(userData));

        // Trigger auth change event
        window.dispatchEvent(new Event("auth-change"));

        setTimeout(() => navigate("/"), 1200);
      } else {
        Swal.fire({
          icon: "error",
          title: "Signup Failed",
          text: res.data.msg || "Something went wrong!",
          background: "#0f1516",
          color: "white",
          confirmButtonColor: "#11C09C",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.response?.data?.msg || "Server error!",
        background: "#0f1516",
        color: "white",
        confirmButtonColor: "#11C09C",
      });
    }
  };    

  return (
    <div className="min-h-screen bg-[#0b0d0e] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl rounded-xl sm:rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[0_8px_30px_rgba(0,0,0,0.7)] border border-[#181b1e]">

        {/* LEFT */}
        <div className="relative bg-[#0f1516] p-6 sm:p-8 lg:p-10 xl:p-14 text-white flex flex-col justify-between overflow-hidden">
          
          {/* Background Image */}
          <img
            src="/assets/images/back.png"
            alt="background"
            className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
          />

          {/* Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0ac4a1] flex items-center justify-center ring-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="sm:w-18 sm:h-18">
                  <path
                    d="M4 12a8 8 0 1 1 8 8"
                    stroke="#052422"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 4v8h8"
                    stroke="#052422"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="text-xl sm:text-2xl font-semibold">크립토엑스</div>
            </div>
          </div>

          {/* Middle Text */}
          <div className="relative z-10 mt-6 sm:mt-8 lg:mt-12">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight">
              크립토엑스는 전 세계{" "}
              <span className="text-[#19c9a6]">200+</span>
            </h2>
            <p className="text-[#19c9a6] font-semibold mt-1 text-sm sm:text-base">
              개국 및 지역에서 서비스합니다.
            </p>
          </div>

          {/* Bottom Stats */}
          <div className="relative z-10 mt-6 sm:mt-8">
            <div className="rounded-lg sm:rounded-xl border border-[#222527] p-4 sm:p-6 bg-[#0f1314]/60 backdrop-blur-sm">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 text-center">
                <div className="py-2">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">7</div>
                  <div className="text-xs sm:text-sm text-[#a0a6a8] mt-1">연간 성과</div>
                </div>

                <div className="py-2">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">
                    10M<span className="text-sm lg:text-lg">+</span>
                  </div>
                  <div className="text-xs sm:text-sm text-[#a0a6a8] mt-1">사용자</div>
                </div>

                <div className="py-2 border-t border-[#202425] pt-3 sm:pt-4">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">1:1</div>
                  <div className="text-xs sm:text-sm text-[#a0a6a8] mt-1">준비금</div>
                </div>

                <div className="py-2 border-t border-[#202425] pt-3 sm:pt-4">
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold">1300+</div>
                  <div className="text-xs sm:text-sm text-[#a0a6a8] mt-1">암호화폐</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="bg-[#16171a] p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 text-white flex flex-col justify-center border-l border-[#1f2224]">
          <div className="max-w-md w-full mx-auto">

            {/* Signup Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#2bcbc0] to-[#0ea68b] flex items-center justify-center flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="sm:w-18 sm:h-18">
                  <path
                    d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                    stroke="#00362d"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20 21v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1"
                    stroke="#00362d"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold">계정 생성</h3>
            </div>

            <p className="text-[#9aa0a1] text-xs sm:text-sm mb-4">
              이메일 또는 크립토엑스 앱을 사용해 가입하세요.
            </p>

            {/* Email Input */}
            <label className="block text-xs sm:text-sm font-medium text-[#9aa0a1] mb-2">
              이메일 계정
            </label>
            <input
              className="w-full bg-[#222528] placeholder:text-[#7f8587] text-[#d7dbdc] px-4 py-3 rounded-md mb-4 border border-transparent focus:border-[#0bb59b] focus:outline-none text-sm"
              placeholder="전화번호/이메일을 입력하세요."
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* Password */}
            <label className="block text-xs sm:text-sm font-medium text-[#9aa0a1] mb-2">
              비밀번호
            </label>
            <input
              className="w-full bg-[#222528] placeholder:text-[#7f8587] text-[#d7dbdc] px-4 py-3 rounded-md mb-6 border border-transparent focus:border-[#0bb59b] focus:outline-none text-sm"
              placeholder="비밀번호를 입력하세요."
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {/* Signup Button */}
            <button
              onClick={handleSignup}
              className="w-full bg-[#13c0a0] text-[#052a24] font-semibold py-3 rounded-full mb-4 shadow-inner hover:brightness-95 transition text-sm sm:text-base"
            >
              <span className="text-white">회원가입</span>
            </button>

            {/* Links */}
            <div className="flex items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-[#95a0a1] mb-6">
              <a href="/login" className="hover:text-white whitespace-nowrap">로그인</a>
              <span className="opacity-40">|</span>
              <a href="#" className="hover:text-white whitespace-nowrap">비밀번호 찾기</a>
            </div>

           

         

          </div>
        </div>

      </div>
    </div>
  );
}