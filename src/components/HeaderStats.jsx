import React from "react";

const HeaderStats = () => {
  return (
    <div className="flex items-center gap-8 overflow-x-auto">
      
      <div className="flex items-center gap-3">
        <h2 className="text-[16px] font-semibold">ETH-220916-1400-C</h2>
        <span className="text-red-500 text-xl font-semibold">179.0</span>
        <span className="bg-[#2A2E39] text-yellow-400 text-[11px] px-2 py-1 rounded">
          7.98x
        </span>
      </div>

      <div className="flex items-center gap-8 text-xs">
        <Stat label="Index" value="1,551.7" />
        <Stat label="Mark" value="165.1" />
        <Stat label="24h Change" value="-14.77%" red />
        <Stat label="24h Vol" value="6.34 ETH" />
        <Stat label="Strike" value="1,400.0" />
        <Stat label="Expiry" value="14d 21h" />
      </div>

    </div>
  );
};

const Stat = ({ label, value, red }) => (
  <div className="flex flex-col text-gray-300">
    <span className="text-gray-500">{label}</span>
    <span className={red ? "text-red-500" : "text-white"}>{value}</span>
  </div>
);

export default HeaderStats;
 