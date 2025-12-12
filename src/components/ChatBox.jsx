
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

// Auto WS/WSS from .env
console.log("🔌 Connecting to Socket URL:", import.meta.env.VITE_SOCKET_URL);
const socket = io(import.meta.env.VITE_SOCKET_URL, {
  transports: ["websocket"],
});

// SOCKET EVENTS DEBUG
socket.on("connect", () => {
  console.log("🟢 SOCKET CONNECTED:", socket.id);
});

socket.on("connect_error", (err) => {
  console.log("🔴 SOCKET CONNECTION ERROR:", err.message);
});

const ChatBox = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Load User From LocalStorage
  useEffect(() => {
    console.log("📦 Checking LocalStorage user...");

    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      console.log("🟢 User Found:", JSON.parse(storedUser));
      setUser(JSON.parse(storedUser));
    } else {
      console.log("⚠ No user found in localStorage");
    }
  }, []);

  // Listen to messages
  // Listen to messages
  useEffect(() => {
    console.log("👂 Listening for incoming messages...");

    socket.on("receive-message", (data) => {
      console.log("📩 [SOCKET MESSAGE RECEIVED]");
      console.log("🧍 User:", data.uniqueName);
      console.log("🆔 UserID:", data.userId);
      console.log("💬 Message:", data.message);
      console.log("⏱ Time:", data.time);
      console.log("====================================");

      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receive-message");
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);

      // 🔥 Fetch profile image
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
    }
  }, []);

  // FETCH OLD MESSAGES WHEN CHAT LOADS
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.log("❌ No token found for fetching messages");
      return;
    }

    console.log("📥 Fetching OLD messages from API...");

    fetch(`${import.meta.env.VITE_API_URL}getMessages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({})
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("🟢 OLD MESSAGE API RESPONSE:", data);

        if (data?.status && Array.isArray(data.messages)) {
          // OLD MESSAGES LOAD HO RAHE HAI
          setMessages(data.messages);
        }
      })
      .catch((err) => console.log("❌ ERROR LOADING MESSAGES:", err));
  }, []);

  function formatChatTime(timestamp) {
    if (!timestamp) return "";

    const date = new Date(timestamp);
    const now = new Date();

    const isSame = (d1, d2) =>
      d1?.getDate() === d2?.getDate() &&
      d1?.getMonth() === d2?.getMonth() &&
      d1?.getFullYear() === d2?.getFullYear();

    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);

    const pad = (n) => String(n).padStart(2, "0");

    // Convert to 12 hour format (AM/PM)
    let hours = date.getHours();
    const minutes = pad(date.getMinutes());
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // convert 0 -> 12
    const timeFormatted = `${hours}:${minutes} ${ampm}`;

    if (isSame(date, now)) return `Today ${timeFormatted}`;
    if (isSame(date, yesterday)) return `Yesterday ${timeFormatted}`;

    const day = pad(date.getDate());
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    return `${day} ${month} ${year}, ${timeFormatted}`;
  }


  // SEND MESSAGE
  const sendMessage = () => {
    if (!message.trim()) {
      console.log("⚠ Empty message… Not sending");
      return;
    }

    const payload = {
      userId: user?._id,
      username: user?.name || user?.uniqueName,
      message: message,
      time: new Date().toLocaleTimeString(),
      avatar: `${import.meta.env.VITE_IMG_URL}${user?.user_image}` // 🔥 ADD THIS
    };




    console.log("📤 Sending to server:", payload);

    socket.emit("send-message", payload);
    setMessage("");
  };

  return (
    <div className="h-[600px] w-full  border border-[#1F242C] flex flex-col">

      {/* HEADER */}
  <div className="px-4 py-2 border-b border-[#1F242C] flex justify-between items-center">

  {/* LEFT: Title + Online Users */}
  <div className="flex items-center gap-3">
  
    
    {/* 🔥 STATIC ONLINE USERS */}
    <div className="text-green-400 text-xs">
     User Online: 690
    </div>
  </div>

  {/* RIGHT: Login / Username */}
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



      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className="flex items-start gap-3">

            {/* USER AVATAR */}
            <img
              src={msg.avatar || "https://i.pravatar.cc/40"}
              alt="user"
              className="w-10 h-10 rounded-full border border-[#2A2E39]"
            />

            <div>
              {/* USERNAME */}
              <div className="text-white font-semibold text-sm">
                {msg.username}
              </div>

              {/* MESSAGE BUBBLE */}
              <div className="bg-[#1A1D22] text-gray-200 px-4 py-2 rounded-xl max-w-[220px] mt-1">
                {msg.message}
              </div>

              {/* TIME */}
              <div className="text-gray-500 text-[10px] mt-1">
                {formatChatTime(msg?.time)}
              </div>

            </div>

          </div>
        ))}
      </div>


      {/* INPUT AREA */}
      <div className="p-3 border-t border-[#1F242C]">
        {!user ? (
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm"
          >
            채팅하려면 로그인하세요
          </button>
        ) : (
          <>
            <input
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                console.log("⌨ Typing:", e.target.value);
              }}
              className="w-full bg-[#111418] px-3 py-2 border border-[#2A2E39] rounded text-white text-sm"
              placeholder="메시지 입력..."
            />

            <button
              onClick={sendMessage}
              className="w-full mt-2 bg-green-600 hover:bg-green-700 text-black py-2 rounded text-sm"
            >
              보내기
            </button>
          </>
        )}
      </div>

    </div>
  );
};

export default ChatBox;
