import React from "react";
import { useNavigate } from "react-router-dom";

const markets = [
  {
    icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
    pair: "BTCUSDT",
    change: "+1.15%",
    price: "86993.27",
  },
  {
    icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    pair: "ETHUSDT",
    change: "+2.90%",
    price: "2882.62",
  },
  {
    icon: "https://cryptologos.cc/logos/solana-sol-logo.png",
    pair: "SOLUSDT",
    change: "+1.44%",
    price: "178.34",
  },
  {
    icon: "https://cryptologos.cc/logos/binance-coin-bnb-logo.png",
    pair: "BNBUSDT",
    change: "-0.52%",
    price: "573.10",
  },
];

const ChartData = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-[#080D11] py-6 flex justify-center px-4 sm:px-6">
      <div
        className="
          max-w-7xl w-full 
          flex flex-wrap 
          items-center 
          justify-start sm:justify-between 
          gap-6 sm:gap-10
        "
      >
        {markets.map((coin, index) => {
          const isPositive = !coin.change.startsWith("-");

          return (
            <div
              key={index}
              className="
                flex items-center gap-3 
                cursor-pointer 
                hover:bg-white/5 
                transition 
                p-2 rounded-lg
                min-w-[160px]
              "
             onClick={() =>
  navigate("/chart-details", {
    state: coin
  })
}

            >
              {/* ICON */}
              <img
                src={coin.icon}
                alt={coin.pair}
                className="w-10 h-10 rounded-full object-contain"
              />

              {/* TEXT */}
              <div>
                {/* PAIR + CHANGE */}
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-sm">
                    {coin.pair}
                  </span>
                  <span
                    className={`font-semibold text-sm ${
                      isPositive ? "text-green-400" : "text-red-500"
                    }`}
                  >
                    {coin.change}
                  </span>
                </div>

                {/* PRICE */}
                <div className="text-[17px] text-white font-bold">
                  ${Number(coin.price).toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChartData;
   