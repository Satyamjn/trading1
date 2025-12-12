import React, { useRef, useEffect, useState } from "react";

export default function ChatDrawer({ isOpen, onClose }) {
  const drawerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { user: "Aman", text: "BTC 롱 진입합니다! 🔥", color: "#11C09C" },
    { user: "Rehan", text: "SOL 브레이크아웃 확인! 🚀", color: "#37D6A8" },
    
    { user: "Kiran", text: "ETH 강한 모멘텀 보입니다!", color: "#3CD1C1" },
    { user: "Zed", text: "오늘 SOL 포지션 누구 들어가나요?", color: "#4AF6C9" },
  ]);

  // CLOSE ON OUTSIDE CLICK
  useEffect(() => {
    function handleClick(e) {
      if (isOpen && drawerRef.current && !drawerRef.current.contains(e.target)) {
        onClose();
      }
    }
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onClose]);

  // AUTO SCROLL
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // SEND MESSAGE
  const sendMessage = () => {
    if (!input.trim()) return;

    const newMsg = { user: "You", text: input, color: "#11C09C" };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          user: "Bot",
          text: "메시지 잘 받았습니다! 👍",
          color: "#37D6A8",
        },
      ]);
    }, 800);
  };

  return (
    <div
      ref={drawerRef}
      className={`
        fixed 
        bottom-0 
        right-0 sm:right-5 
        w-full sm:w-[350px] 
        h-[80vh] sm:h-[420px]
        bg-[#080D11]/95 backdrop-blur-2xl 
        border border-[#11C09C]/20
        shadow-[0_0_25px_#11C09C40] 
        rounded-t-2xl sm:rounded-2xl 
        overflow-hidden flex flex-col 
        z-50
        transition-all duration-300
        ${isOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"}
      `}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0A1114] border-b border-[#11C09C]/20">
        <h2 className="text-lg font-bold text-white tracking-wide">
          글로벌 채팅 🌍
        </h2>
        <button onClick={onClose} className="text-gray-400 hover:text-[#11C09C] transition">
          ✕
        </button>
      </div>

      {/* MESSAGES AREA */}
      <div
        className="flex-1 overflow-y-auto p-4 space-y-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style>{`div::-webkit-scrollbar { display: none; }`}</style>

        {messages.map((m, idx) => (
          <div key={idx} className="flex items-start gap-3">
            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-bold"
              style={{ backgroundColor: `${m.color}22`, color: m.color }}
            >
              {m.user[0].toUpperCase()}
            </div>

            {/* Message Box */}
            <div className="bg-[#0F1A1D] p-3 rounded-xl border border-[#11C09C]/15 shadow text-sm w-[220px]">
              <p className="font-semibold" style={{ color: m.color }}>
                {m.user}
              </p>
              <p className="text-gray-200 mt-1">{m.text}</p>
            </div>
          </div>
        ))}

        <div ref={messagesEndRef}></div>
      </div>

      {/* INPUT AREA */}
      <div className="p-3 bg-[#0A1114] border-t border-[#11C09C]/20">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="
              flex-1 bg-[#0F1A1D] 
              border border-[#11C09C]/20 
              rounded-xl px-4 py-2 
              text-sm text-white outline-none
            "
            placeholder="메시지를 입력하세요..."
          />

          <button
            onClick={sendMessage}
            className="
              bg-[#11C09C] 
              text-black font-semibold 
              px-4 py-2 
              rounded-xl shadow 
              hover:scale-[1.03] transition
            "
          >
            보내기 →
          </button>
        </div>
      </div>
    </div>
  );
}
