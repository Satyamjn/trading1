import React, { useState } from "react";
import ChatBox from "./ChatBox";
import OpenPositions from "./OpenPositions";

export default function MobileTabs() {
  const [tab, setTab] = useState("chat");

  return (
    <div className="w-full h-full flex flex-col">

      {/* Tabs */}
      <div className="flex border-b border-[#2A2E39]">
        <button
          onClick={() => setTab("chat")}
          className={`flex-1 py-2 text-sm ${
            tab === "chat" ? "text-blue-400 border-b-2 border-blue-400" : "text-gray-400"
          }`}
        >
          Chat
        </button>

        <button
          onClick={() => setTab("positions")}
          className={`flex-1 py-2 text-sm ${
            tab === "positions"
              ? "text-blue-400 border-b-2 border-blue-400"
              : "text-gray-400"
          }`}
        >
          Positions
        </button>
      </div>

      {/* Content */}
      <div className="flex-1">
        {tab === "chat" ? <ChatBox /> : <OpenPositions />}
      </div>

    </div>
  );
}
 