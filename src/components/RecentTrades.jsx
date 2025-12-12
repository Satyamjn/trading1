export const RecentTrades = () => {
  const trades = [
    { price: "0.043743", amount: "6.999K", time: "14:38:04", green: true },
    { price: "0.043721", amount: "3.912K", time: "14:37:53" },
    { price: "0.046164", amount: "208.919", time: "14:37:46", green: true },
    { price: "0.046161", amount: "3.666K", time: "14:37:42" },
    { price: "0.046130", amount: "7.238K", time: "14:37:33", green: true },
    { price: "0.046119", amount: "51.000", time: "14:37:24" },
  ];

  return (
    <div className="bg-[#0B0E11] border border-[#1F242C] rounded-md px-4 py-3 h-[300px] flex flex-col overflow-y-auto">

      {/* Title */}
      <h3 className="text-[13px] font-medium text-gray-300 mb-2">주문</h3>

      {/* Header Row */}
      <div className="grid grid-cols-3 text-[11px] text-gray-500 pb-2 border-b border-[#1F242C]">
        <span>가격(USDT)</span>
        <span className="text-center">수량(CET)</span>
        <span className="text-right">시간</span>
      </div>

      {/* Trades List */}
      <div className="mt-2 space-y-1">
        {trades.map((t, i) => (
          <div
            key={i}
            className="grid grid-cols-3 py-[3px] text-[13px] hover:bg-[#1A1F26] cursor-pointer transition"
          >
            {/* Price */}
            <span
              className={
                t.green ? "text-green-400" : "text-red-400"
              }
            >
              {t.price}
            </span>

            {/* Amount */}
            <span className="text-center text-gray-300">{t.amount}</span>

            {/* Time */}
            <span className="text-right text-gray-500">{t.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
