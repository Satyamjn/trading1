import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full bg-[#080D11] py-16 sm:py-24 flex justify-center px-4">
      <div
        className="
          max-w-7xl w-full 
          bg-[#060A0D] 
          rounded-[30px] 
          flex flex-col md:flex-row 
          items-center 
          justify-between 
          px-6 sm:px-10 
          py-14 sm:py-20
          shadow-[0_0_50px_rgba(17,192,156,0.15)] 
          animate-fadeIn
        "
      >

        {/* LEFT SIDE */}
        <div className="flex-1 text-left w-full">
          <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
            당신의{" "}
            <span className="bg-gradient-to-r from-[#11C09C] to-[#3CE7CE] bg-clip-text text-transparent">
              암호화폐 거래
            </span>{" "}
            전문가
          </h1>

          <h2 className="text-[#11C09C] text-xl sm:text-2xl md:text-3xl font-bold mt-4">
            <Typewriter
              words={[
                "글로벌 디지털 자산 거래 플랫폼",
                "가장 빠른 거래 속도",
                "최고 수준의 보안 시스템",
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </h2>

          <p className="text-gray-400 text-base sm:text-lg mt-5 max-w-lg">
            쉽고 빠르게 가입하고 세계 최고 수준의 암호화폐 거래 환경을 경험하세요.
          </p>

          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 sm:mt-10 w-full">
            <input
              type="text"
              placeholder="이메일 계정"
              className="
                bg-[#121417] 
                text-gray-300 
                px-5 py-3 
                rounded-lg 
                border border-gray-700 
                w-full sm:w-64 
                focus:outline-none 
                focus:ring-2 
                focus:ring-[#11C09C]
              "
            />

            <button
              onClick={() => navigate("/signup")}
              className="
                bg-[#11C09C] 
                text-white 
                font-semibold 
                px-8 py-3 
                rounded-lg 
                hover:bg-[#0fa988] 
                transition 
                transform 
                hover:scale-105 
                shadow-[0_0_15px_rgba(17,192,156,0.4)] 
                w-full sm:w-auto
              "
            >
              가입
            </button>
          </div>
        </div>

        {/* RIGHT SIDE GIF */}
        <div className="flex-1 flex justify-center mt-10 md:mt-0 w-full">
          <img
            src="/assets/images/back2u.gif"
            alt="Hero GIF"
            className="
              w-[300px] 
              sm:w-[380px] 
              md:w-[620px] 
              md:h-[500px] 
              object-contain 
              select-none 
              pointer-events-none 
              drop-shadow-[0_0_20px_rgba(17,192,156,0.2)]
            "
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
