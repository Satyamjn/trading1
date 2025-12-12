// Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import { Mail, Lock, User, Apple, Globe } from "lucide-react";


export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



  const handlelogin = async () => {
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
        `${import.meta.env.VITE_API_URL}login`,
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res?.data?.result === "true") {
        Swal.fire({
          icon: "success",
          title: "Login Successful!",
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

       setTimeout(() => {
  navigate("/");
  window.location.reload(); // 🔥 Page refresh after redirect
}, 1200);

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



                                                               


  const handleGoogleLogin = async (googleToken) => {
    try {
      const decoded = jwtDecode(googleToken);   // ✔ decode google token
      const googleId = decoded.sub;             // ✔ Google User ID

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}googleLogin`,
        {
          token: googleToken,
          googleId: googleId      // ✔ backend को googleId भेज रहे हैं
        }
      );

      if (res.data.result === "true") {
        localStorage.setItem("token", res.data.token);

        const userData = {
          _id: res.data.user._id,
          name: res.data.user.name,
          email: res.data.user.email,
          user_image: res.data.user.user_image,
          user_status: res.data.user.user_status,
          active_status: res.data.user.active_status,
          userType: res.data.user.userType,
          blance: res.data.user.blance,
          uniqueName: res.data.user.uniqueName,
        };

        localStorage.setItem("user", JSON.stringify(userData));

        window.dispatchEvent(new Event("auth-change"));

        Swal.fire({
          icon: "success",
          title: "Google Login Successful!",
          timer: 1500,
          showConfirmButton: false,
          background: "#0f1516",
          color: "white",
        });

       setTimeout(() => {
  navigate("/");
  window.location.reload(); // 🔥 refresh after google login
}, 1000);

      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text: res.data.msg || "Something went wrong!",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Something went wrong!",
      });
    }
  };



  // ========================
  return (
    <div className="min-h-screen bg-[#0b0d0e] flex items-center justify-center p-3 sm:p-4 md:p-6">
      <div className="w-full max-w-6xl rounded-xl sm:rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[0_8px_30px_rgba(0,0,0,0.7)] border border-[#181b1e]">

        {/* LEFT - Hidden on small mobile, shown on tablet and up */}
        <div className="relative bg-[#0f1516] p-6 sm:p-8 lg:p-10 xl:p-14 text-white flex flex-col justify-between overflow-hidden hidden sm:flex">

          {/* Background Image */}
          <img
            src="/assets/images/back.png"
            alt="Back Image"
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
                    10M+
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

        {/* RIGHT - Login Form */}
        <div className="bg-[#16171a] p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12 text-white flex flex-col justify-center border-l border-[#1f2224]">

          <div className="max-w-md w-full mx-auto">

            {/* Mobile-only Logo for small screens */}
            <div className="flex items-center justify-center gap-3 mb-6 sm:hidden">
              <div className="w-10 h-10 rounded-full bg-[#0ac4a1] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
              <div className="text-xl font-semibold">크립토엑스</div>
            </div>

            {/* Login Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#2bcbc0] to-[#0ea68b] flex items-center justify-center flex-shrink-0">
                <User size={14} className="sm:w-4 sm:h-4" />
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold">로그인</h3>
            </div>

            <p className="text-[#9aa0a1] text-xs sm:text-sm mb-4">
              계정 또는 크립토엑스 앱 스캔으로 로그인하세요.
            </p>



            {/* Email Input */}
            <div className="mb-4">
              <label className="block text-xs sm:text-sm font-medium text-[#9aa0a1] mb-2">
                이메일 계정
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7f8587]" size={18} />
                <input
                  className="w-full bg-[#222528] placeholder:text-[#7f8587] text-[#d7dbdc] pl-10 pr-4 py-3 rounded-md border border-transparent focus:border-[#0bb59b] focus:outline-none text-sm"
                  placeholder="전화번호/이메일을 입력하세요."
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <label className="block text-xs sm:text-sm font-medium text-[#9aa0a1] mb-2">
                비밀번호
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7f8587]" size={18} />
                <input
                  className="w-full bg-[#222528] placeholder:text-[#7f8587] text-[#d7dbdc] pl-10 pr-4 py-3 rounded-md border border-transparent focus:border-[#0bb59b] focus:outline-none text-sm"
                  placeholder="비밀번호를 입력하세요."                             
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />  
              </div>  
            </div>  
  
            {/* Login Button */}                 
            <button                     
              onClick={handlelogin}
              className="w-full bg-[#13c0a0] text-[#052a24] font-semibold py-3 rounded-full mb-4 shadow-inner hover:brightness-95 transition text-sm sm:text-base"
            >
              <span className="text-white">로그인</span>
            </button>

            {/*  Forgot Password */}
            <div className="flex items-center justify-between mb-6">

              <a href="#" className="text-xs sm:text-sm text-[#13c0a0] hover:underline">
                비밀번호 찾기
              </a>
            </div>

            {/* Bottom Links */}
            <div className="flex items-center justify-center gap-4 text-xs sm:text-sm text-[#95a0a1] mb-6">
              <span className="text-[#9aa0a1]">계정이 없으신가요?</span>
              <a href="/signup" className="text-[#13c0a0] font-medium hover:underline">
                회원가입
              </a>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-[1px] bg-[#2a2e2f]"></div>
              <div className="text-xs text-[#808688] whitespace-nowrap">다른 방법으로 로그인</div>
              <div className="flex-1 h-[1px] bg-[#2a2e2f]"></div>
            </div>

            {/* Social Buttons */}
            {/* Social Buttons */}
           {/* Social Buttons */}
<div className="flex flex-col sm:flex-row gap-3">

  {/* Google --- COMMENTED */}
  {/*
  <div
    className="flex-1 px-4 py-3 rounded-full border border-[#2b2f30] flex items-center justify-center gap-3 text-xs sm:text-sm bg-transparent transition"
    onClick={() => {
      document.querySelector('div[role="button"][aria-labelledby="button-label"]')?.click();
    }}
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
      alt="google"
      className="w-4 sm:w-5"
    />
    <span className="text-[#e6e9ea]">Google</span>
  </div>

  <div style={{ display: 'none' }}>
    <GoogleLogin
      onSuccess={(credentialResponse) => {
        const token = credentialResponse.credential;
        try {
          const decoded = jwtDecode(token);
          console.log("Google User:", decoded);
          handleGoogleLogin(token);
        } catch (err) {
          Swal.fire({
            icon: "error",
            title: "Token Decode Failed!",
            background: "#0f1516",
            color: "white",
          });
        }
      }}
      onError={() => {
        Swal.fire({
          icon: "error",
          title: "Google Login Failed!",
          background: "#0f1516",
          color: "white",
        });
      }}
    />
  </div>
  */}

 

    <div
    
    className="flex-1 px-4 py-3 rounded-full border border-[#FEE500] flex items-center justify-center gap-3 text-xs sm:text-sm bg-[#FEE500] text-black font-medium cursor-pointer hover:brightness-95 transition"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/732/732234.png"
      className="w-5 h-5 rounded-full"
      alt="kakao"
    />
    Kakao 로그인
  </div>

  {/* 🟢 NAVER LOGIN BUTTON */}
 {/* 🟢 NAVER LOGIN BUTTON */}
<div
 
  className="flex-1 px-4 py-3 rounded-full border border-[#03C75A] flex items-center justify-center gap-3 text-xs sm:text-sm bg-[#03C75A] text-white font-medium cursor-pointer hover:brightness-95 transition"
>
  <img
    src="https://cdn-icons-png.flaticon.com/512/825/825484.png"
    className="w-5 h-5 rounded"
    alt="naver"
  />
  Naver 로그인
</div>

</div>


            {/* Terms */}
            <div className="mt-6 text-center">
              <p className="text-xs text-[#808688]">
                로그인 시 크립토엑스의{" "}
                <a href="#" className="text-[#13c0a0] hover:underline">이용약관</a>과{" "}
                <a href="#" className="text-[#13c0a0] hover:underline">개인정보 처리방침</a>에 동의하는 것으로 간주됩니다.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}   