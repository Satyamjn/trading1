// src/pages/Pagenotfound.jsx
import React from "react";


const Pagenotfound = () => {
  return (
    <div className="min-h-screen w-full bg-[#080D11] flex flex-col items-center justify-center px-4 text-white relative overflow-hidden">

      {/* ANIMATED BACKGROUND GRADIENT */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-[#11C09C] rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-[#FF6B6B] rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4F46E5] rounded-full mix-blend-soft-light filter blur-3xl opacity-10 animate-pulse delay-500"></div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 text-center max-w-4xl w-full">
        
        {/* ERROR CODE */}
        <div className="mb-8">
          <h1 className="text-9xl md:text-[12rem] font-bold bg-gradient-to-r from-[#11C09C] via-[#4F46E5] to-[#FF6B6B] bg-clip-text text-transparent animate-gradient-x">
            404
          </h1>
        </div>

        {/* MESSAGE */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            Oops! Page Not Found
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            The page you're looking for seems to have wandered off into the digital void. 
            Let's get you back on track.
          </p>
        </div>

    

        {/* ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="
            px-8 py-4 
            bg-gradient-to-r from-[#11C09C] to-[#0D9488]
            hover:from-[#0D9488] hover:to-[#11C09C]
            text-white font-semibold 
            rounded-2xl
            shadow-lg
            transform hover:scale-105
            transition-all duration-300
            hover:shadow-[0_0_30px_rgba(17,192,156,0.4)]
            flex items-center gap-2
          ">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Go Home
          </button>
          
    
        </div>

        {/* DECORATIVE ELEMENTS */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#11C09C] rounded-full opacity-10 blur-2xl animate-bounce"></div>
        <div className="absolute -bottom-10 -left-20 w-32 h-32 bg-[#4F46E5] rounded-full opacity-10 blur-2xl animate-bounce delay-700"></div>
      </div>

      {/* FLOATING PARTICLES */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#11C09C] rounded-full opacity-60 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

    </div>
  );
};

export default Pagenotfound;