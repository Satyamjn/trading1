// ChatButton.jsx
import React from "react";
import { MessageCircle } from "lucide-react";

export default function ChatButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        fixed 
        bottom-4 sm:bottom-5 
        right-4 sm:right-5 
        z-50 
        bg-primary text-black 
        p-4 sm:p-4 
        rounded-full shadow-xl 
        hover:scale-105 active:scale-95 
        transition-all duration-200
      "
    >
      <MessageCircle size={22} />
    </button>
  );
}
