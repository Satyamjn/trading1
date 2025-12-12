import React from "react";

const asks = [
  { price: "95230.00", size: "0.363", total: "8.471" },
  { price: "95231.00", size: "0.185", total: "8.108" },
  { price: "95231.00", size: "0.137", total: "7.239" },
  { price: "95232.00", size: "0.136", total: "5.986" },
];

const bids = [
  { price: "95230.00", size: "1.005", total: "1.005" },
  { price: "95229.00", size: "0.080", total: "1.085" },
  { price: "95228.00", size: "0.084", total: "1.445" },
  { price: "95227.00", size: "0.136", total: "2.345" },
];

const OrderBook = () => {
  return (
    <div className="w-[300px] bg-[#0B0E11] border border-[#1F242C] rounded-lg flex flex-col text-xs text-gray-300">

      <div className="px-3 py-2 border-b border-[#1F242C] flex gap-4 text-[13px]">
        <button className="text-yellow-400 font-semibold">Order Book</button>
        <button className="text-gray-500">Recent Trades</button>
      </div>

      <div className="grid grid-cols-3 px-3 py-2 border-b border-[#1F242C] text-gray-500">
        <span>Price(USD)</span>
        <span className="text-right">Size</span>
        <span className="text-right">Total</span>
      </div>

      {/* ASKS */}
      <div className="flex-1 overflow-y-auto">
        {asks.map((i, k) => (
          <div key={k} className="relative grid grid-cols-3 px-3 py-1 text-right">                       
            <span className="text-left text-red-400">{i.price}</span>      
            <span>{i.size}</span>                  
            <span>{i.total}</span>
             <div className="absolute right-0 top-0 bottom-0 bg-red-900/30" style={{ width: `${(k+1)*10}%` }} />
          </div>
        ))}     
      </div>
     
      {/* MID PRICE */}
      <div className="text-center py-2 text-[14px] font-semibold border-y border-[#1F242C] bg-[#12181F]">
        <span className="text-red-400">↓ 95,223.60</span>
        <span className="text-yellow-400 ml-2">↕ 95,223.70</span>
      </div>

      {/* BIDS */}  
      <div className="flex-1 overflow-y-auto">
        {bids.map((i, k) => (    
          <div key={k} className="relative grid grid-cols-3 px-3 py-1 text-right">
            <span className="text-left text-green-400">{i.price}</span>
            <span>{i.size}</span>
            <span>{i.total}</span>  
            <div className="absolute right-0 top-0 bottom-0 bg-green-900/30" style={{ width: `${(k+1)*10}%` }} />
          </div>    
        ))}   
      </div> 

    </div>
  );
};

export default OrderBook;
