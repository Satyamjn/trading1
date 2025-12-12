// import axios from 'axios'
// import React, { useEffect, useState } from 'react'

// const Test = () => {
//     const [message, setMessage] = useState([]);
//     const token = localStorage.getItem("token");

//     const fetchMsg = async () => {
       
     
//         try {
//             const response = await axios.post("https://test1.vaishnavithekua.com/api/website/getMessages",
//                 {},
//                 {
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     }
//                 }
//             )
//             if (response.data.status === true) {
//                 setMessage(response.data.messages)


//             }

//         } catch (err) {
//             console.log(err)
//         }
//     }
//     useEffect(() => {
        
//         fetchMsg()
//     }, []);

//     return (

//         <div>

//             {
//                 message.length > 0 ? (
//                     message.map((msg, index) => (
//                        <div key={index}>
//                          { msg.userId }
//                         </div>

//                     ))
//                 ) : (
//                     <p>not  found</p>
//                 )
//             }
//         </div>
//     );
// };

// export default Test;


import React, { useEffect, useState } from "react";

export default function Test() { 
  const [liveData, setLiveData] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState("Connecting...");

  useEffect(() => {
    const ws = new WebSocket("wss://test1.vaishnavithekua.com/api/website/livePositions");

    ws.onopen = () => {
      console.log("WebSocket Connected");
      setConnectionStatus("🟢 Connected");
    };

    ws.onerror = (err) => {
      console.log("WebSocket Error:", err);
      setConnectionStatus("🔴 Error");
    };

    ws.onmessage = (msg) => {
      try {
        const data = JSON.parse(msg.data);
        console.log("Live Positions:", data);
        setLiveData(data);
      } catch (error) {
        console.error("JSON parse error:", error);
      }
    };

    ws.onclose = () => {
      console.log("WebSocket Disconnected");
      setConnectionStatus("🔴 Disconnected");
    };

    return () => ws.close();
  }, []);

  return (
    <div className="p-5 text-white">
      <h2 className="text-xl font-bold mb-2">WebSocket Live Positions Test</h2>

      <p className="mb-4">{connectionStatus}</p>

      <pre className="bg-[#1A1D24] p-4 rounded border border-gray-700 text-sm overflow-auto">
        {liveData ? JSON.stringify(liveData, null, 2) : "Waiting for data..."}
      </pre>
    </div>
  );
}
