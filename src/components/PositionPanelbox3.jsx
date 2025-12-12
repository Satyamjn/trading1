import React from 'react'
import axios from "axios";
import { useEffect, useRef, useState } from "react";
const PositionPanelbox3 = () => {

    // ====================Openposition====================================
  
  const [orders, setOrders] = useState([]);
  const [transactionHistory, setTransactionHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("positions");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [positions, setPositions] = useState([]);

  // Filter only orders with status "open"
  const openOrders = orders.filter((o) => o.status === "open");



  // ---- Fetch User Orders ----




  useEffect(() => {
    const token =localStorage.setItem('token')

    if (!token) return;

    let ws;

    const connectWebSocket = () => {
      ws = new WebSocket(`${import.meta.env.VITE_POSITION_URL}`);

      ws.onopen = () => {
        console.log("WS Connected");

        ws.send(
          JSON.stringify({
            type: "subscribe",
            channel: "positions",
            token: token,
          })
        );
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          // Universal handler
          if (Array.isArray(data)) {
            setPositions(data);
          } else if (data.data && Array.isArray(data.data)) {
            setPositions(data.data);
          } else if (data.positions && Array.isArray(data.positions)) {
            setPositions(data.positions);
          } else if (data.type === "positions_update" && Array.isArray(data.data)) {
            setPositions(data.data);
          }
        } catch (error) {
          console.log("WS Parse Error", error);
        }
      };

      ws.onerror = (err) => {
        console.log("WS Error:", err);
      };

      ws.onclose = () => {
        console.log("WS Disconnected, reconnecting...");
        setTimeout(connectWebSocket, 1500); // Auto reconnect
      };
    };

    connectWebSocket();

    return () => ws?.close();
  }, []);





  // ---- Fetch Transaction History ----
  useEffect(() => {
    const token =localStorage.setItem('token')

    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}getTransactionHistory`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setTransactionHistory(res.data.data);
      } catch (error) {
        console.log("Error fetching history:", error);
      }
    };

    fetchHistory();
  }, []);

  const positionRows = positions;   // API DATA


  // Get current items based on active tab
  const getCurrentItems = () => {
    switch (activeTab) {
      case "positions":
        return positionRows;
      case "orders":
        return orders;
      case "open":
        return openOrders;
      case "trades":
        return transactionHistory || [];
      default:
        return [];
    }
  };

  const allItems = getCurrentItems();

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = allItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(allItems.length / itemsPerPage);

  // Reset to page 1 when tab changes
  useEffect(() => {
    
    setCurrentPage(1);
  }, [activeTab]);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Pagination component
  const Pagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex items-center justify-center gap-2 mt-4 pb-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`px-3 py-1 text-sm rounded ${currentPage === 1
            ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
            : 'bg-[#1F242C] text-gray-300 hover:bg-[#2A2E39]'}`}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`px-3 py-1 text-sm rounded ${currentPage === page
              ? 'bg-yellow-400 text-black font-semibold'
              : 'bg-[#1F242C] text-gray-300 hover:bg-[#2A2E39]'}`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`px-3 py-1 text-sm rounded ${currentPage === totalPages
            ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
            : 'bg-[#1F242C] text-gray-300 hover:bg-[#2A2E39]'}`}
        >
          Next
        </button>

        <span className="text-gray-400 text-sm ml-2">
          Page {currentPage} of {totalPages} ({allItems.length} items)
        </span>
      </div>
    );
  };

  // ===============================================================

  return (
       <div className="w-full bg-[#1A1D24] border border-[#2A2D35] rounded-md h-52 flex flex-col">
            {/* ----------- Tabs ----------- */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-400 border-b border-[#1F242C] px-4 py-3">
              <span
                onClick={() => setActiveTab("positions")}
                className={`cursor-pointer ${activeTab === "positions" ? "text-yellow-400 font-semibold" : ""}`}
              >
                포지션 ({positionRows.length})
              </span>
              <span
                onClick={() => setActiveTab("open")}
                className={`cursor-pointer ${activeTab === "open" ? "text-yellow-400 font-semibold" : ""}`}
              >
                미체결 주문 ({openOrders.length})
              </span>
              <span
                onClick={() => setActiveTab("orders")}
                className={`cursor-pointer ${activeTab === "orders" ? "text-yellow-400 font-semibold" : ""}`}
              >
                주문 내역 ({orders.length})
              </span>
              <span
                onClick={() => setActiveTab("trades")}
                className={`cursor-pointer ${activeTab === "trades" ? "text-yellow-400 font-semibold" : ""}`}
              >
                거래 내역 ({transactionHistory?.length || 0})
              </span>
            </div>

            {/* ---------- Content Area ---------- */}
            <div className="flex-1 overflow-hidden flex flex-col">
              {/* ---------- POSITIONS TAB ---------- */}
              {activeTab === "positions" && (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="overflow-x-auto custom-scroll flex-1">
                    {/* Header */}
                    <div
                      className="
              grid 
              grid-cols-[180px_80px_80px_80px_120px_70px_100px_160px] 
              min-w-[1000px]
              py-2 px-4 text-gray-500 border-b border-[#1F242C] text-[11px] sticky top-0 bg-[#1A1D24]
            "
                    >
                      <span>심볼</span>
                      <span>수량</span>
                      <span>사용 가능</span>
                      <span>평균 가격</span>
                      <span>미실현 손익</span>
                      <span>ROE%</span>
                      <span>시장 가치</span>
                      <span className="text-right">청산</span>
                    </div>

                    {/* Rows */}
                    {currentItems.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center">
                        <p className="text-center text-gray-500 py-4">No positions</p>
                      </div>
                    ) : (
                      <div>
                        {currentItems.map((row) => (
                          <div
                            key={row._id}
                            className="
                    grid 
                    grid-cols-[180px_80px_80px_80px_120px_70px_100px_160px] 
                    min-w-[1000px]
                    py-2 px-4 border-b border-[#1F242C] text-[12px] 
                    items-center hover:bg-white/5 transition
                  "
                          >
                            {/* Symbol */}
                            <span className="text-white truncate">{row.symbol}</span>

                            {/* Qty */}
                            <span className="text-green-400 truncate">{row.qty}</span>

                            {/* Available */}
                            <span>{row.available}</span>

                            {/* Avg Price */}
                            <span>{row.avgPrice}</span>

                            {/* PnL (Not Provided by API) */}
                            <span className="text-yellow-400">{row.pnl}</span>

                            {/* ROE% (Not Provided by API) */}
                            <span className="text-yellow-400">{row.roe}%</span>

                            {/* Market Value = total */}
                            <span>{row.total}</span>

                            {/* Close Button */}
                            <div className="flex items-center gap-2 justify-end">
                              <input
                                defaultValue={row.currentPrice}
                                className="w-16 bg-[#111418] border border-[#2A2E39] px-2 py-1 rounded text-gray-200 text-right text-[11px]"
                              />
                              <input
                                defaultValue={row.qty}
                                className="w-14 bg-[#111418] border border-[#2A2E39] px-2 py-1 rounded text-gray-200 text-right text-[11px]"
                              />
                              <button className="text-yellow-400 font-semibold hover:underline text-xs">
                                청산
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <Pagination />
                </div>
              )}

              {/* ---------- ORDER DETAILS TAB ---------- */}
              {activeTab === "orders" && (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="overflow-x-auto custom-scroll flex-1">
                    {/* Header */}
                    <div
                      className="
              grid 
              grid-cols-[120px_80px_90px_90px_120px_80px_110px_110px] 
              min-w-[1000px]
              py-2 px-4 text-gray-500 border-b border-[#1F242C] text-[11px] sticky top-0 bg-[#1A1D24]
            "
                    >
                      <span>심볼</span>
                      <span>타입</span>
                      <span>수량</span>
                      <span>가격</span>
                      <span>총합</span>
                      <span>상태</span>
                      <span>날짜</span>
                      <span>시간</span>
                    </div>

                    {/* API Order Rows */}
                    {currentItems.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center">
                        <p className="text-center text-gray-500 py-4">No orders</p>
                      </div>
                    ) : (
                      <div>
                        {currentItems.map((item) => {
                          const dateObj = new Date(item.time);
                          const date = dateObj.toLocaleDateString();
                          const time = dateObj.toLocaleTimeString();

                          return (
                            <div
                              key={item._id}
                              className="
                      grid 
                      grid-cols-[120px_80px_90px_90px_120px_80px_110px_110px]
                      min-w-[1000px]
                      py-2 px-4 border-b border-[#1F242C] 
                      text-[12px] hover:bg-white/5 transition
                    "
                            >
                              <span className="text-white">{item.symbol}</span>
                              <span className="text-yellow-400">{item.type}</span>
                              <span>{item.qty}</span>
                              <span>{item.price}</span>
                              <span>{item.total}</span>
                              <span
                                className={
                                  item.status === "filled"
                                    ? "text-green-400"
                                    : item.status === "open"
                                      ? "text-yellow-400"
                                      : "text-red-400"
                                }
                              >
                                {item.status}
                              </span>
                              <span>{date}</span>
                              <span>{time}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <Pagination />
                </div>
              )}

              {/* ---------- OPEN ORDERS TAB ---------- */}
              {activeTab === "open" && (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="overflow-x-auto custom-scroll flex-1">
                    {/* Header */}
                    <div
                      className="
              grid 
              grid-cols-[120px_80px_90px_90px_120px_80px_110px_110px] 
              min-w-[1000px]
              py-2 px-4 text-gray-500 border-b border-[#1F242C] text-[11px] sticky top-0 bg-[#1A1D24]
            "
                    >
                      <span>심볼</span>
                      <span>타입</span>
                      <span>수량</span>
                      <span>가격</span>
                      <span>총합</span>
                      <span>상태</span>
                      <span>날짜</span>
                      <span>시간</span>
                    </div>

                    {currentItems.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center">
                        <p className="text-center text-gray-500 py-4">No open orders</p>
                      </div>
                    ) : (
                      <div>
                        {currentItems.map((item) => {
                          const dateObj = new Date(item.time);
                          const date = dateObj.toLocaleDateString();
                          const time = dateObj.toLocaleTimeString();

                          return (
                            <div
                              key={item._id}
                              className="
                      grid 
                      grid-cols-[120px_80px_90px_90px_120px_80px_110px_110px]
                      min-w-[1000px]
                      py-2 px-4 border-b border-[#1F242C] 
                      text-[12px] hover:bg-white/5 transition
                    "
                            >
                              <span className="text-white">{item.symbol}</span>
                              <span className="text-yellow-400">{item.type}</span>
                              <span>{item.qty}</span>
                              <span>{item.price}</span>
                              <span>{item.total}</span>
                              <span className="text-yellow-400">{item.status}</span>
                              <span>{date}</span>
                              <span>{time}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <Pagination />
                </div>
              )}

              {/* ---------- TRADES TAB ---------- */}
              {activeTab === "trades" && (
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="overflow-x-auto custom-scroll flex-1">
                    {/* Header */}
                    <div
                      className="
              grid 
              grid-cols-[120px_80px_70px_90px_100px_130px_130px_110px_110px]
              min-w-[1200px]
              py-2 px-4 text-gray-500 border-b border-[#1F242C] text-[11px] sticky top-0 bg-[#1A1D24]
            "
                    >
                      <span>심볼</span>
                      <span>Side</span>
                      <span>Qty</span>
                      <span>Price</span>
                      <span>Amount</span>
                      <span>Balance Before</span>
                      <span>Balance After</span>
                      <span>Date</span>
                      <span>Time</span>
                    </div>

                    {/* If no data */}
                    {currentItems.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center">
                        <p className="text-center text-gray-500 py-4">No trade history</p>
                      </div>
                    ) : (
                      <div>
                        {currentItems.map((item) => {
                          const dateObj = item?.createdAt ? new Date(item?.createdAt) : null;
                          const date = dateObj?.toLocaleDateString() ?? "-";
                          const time = dateObj?.toLocaleTimeString() ?? "-";

                          return (
                            <div
                              key={item?._id}
                              className="
                      grid 
                      grid-cols-[120px_80px_70px_90px_100px_130px_130px_110px_110px]
                      min-w-[1200px]
                      py-2 px-4 border-b border-[#1F242C] 
                      text-[12px] hover:bg-white/5 transition
                    "
                            >
                              {/* Symbol */}
                              <span className="text-white">{item?.symbol ?? "-"}</span>

                              {/* Side */}
                              <span
                                className={
                                  item?.side === "buy"
                                    ? "text-green-400"
                                    : item?.side === "sell"
                                      ? "text-red-400"
                                      : "text-gray-400"
                                }
                              >
                                {item?.side ?? "-"}
                              </span>

                              {/* Qty */}
                              <span>{item?.qty ?? "-"}</span>

                              {/* Price */}
                              <span>{item?.price ?? "-"}</span>

                              {/* Amount */}
                              <span>{item?.amount ?? "-"}</span>

                              {/* Balance Before */}
                              <span>{item?.balanceBefore ?? "-"}</span>

                              {/* Balance After */}
                              <span>{item?.balanceAfter ?? "-"}</span>

                              {/* Date */}
                              <span>{date}</span>

                              {/* Time */}
                              <span>{time}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <Pagination />
                </div>
              )}
            </div>
          </div>

 
  )
}

export default PositionPanelbox3