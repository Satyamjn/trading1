import React, { useEffect, useRef } from "react";

export const TradingChart = ({ symbol = "BINANCE:BTCUSDT" }) => {
  const chartId = useRef(`tv_chart_${Math.random()}`);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;

    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          autosize: true,         
          symbol,
          interval: "15",
          timezone: "Asia/Seoul",
          theme: "dark",
          style: "1",
          locale: "en",
          container_id: chartId.current,

          studies: [
            "MASimple@tv-basicstudies",
            "MASimple@tv-basicstudies",
            "MACD@tv-basicstudies",
            "Volume@tv-basicstudies",
          ],

          overrides: {
            "paneProperties.background": "#0e0f0f",
            "paneProperties.vertGridProperties.color": "rgba(255,255,255,0.06)",
            "paneProperties.horzGridProperties.color": "rgba(255,255,255,0.06)",

            "mainSeriesProperties.candleStyle.upColor": "#00BFA5",
            "mainSeriesProperties.candleStyle.downColor": "#E54E4E",
            "mainSeriesProperties.candleStyle.borderUpColor": "#00BFA5",
            "mainSeriesProperties.candleStyle.borderDownColor": "#E54E4E",
            "mainSeriesProperties.candleStyle.wickUpColor": "#00BFA5",
            "mainSeriesProperties.candleStyle.wickDownColor": "#E54E4E",

            "scalesProperties.textColor": "#d1d4dc",
          },

          studies_overrides: {
            "MASimple@tv-basicstudies.1.color": "#4AA8FF",
            "MASimple@tv-basicstudies.2.color": "#A7C5FF",
            "Volume.volume.color.0": "rgba(229,78,78,0.6)",
            "Volume.volume.color.1": "rgba(0,191,165,0.6)",
            "MACD.macd.color": "#4AA8FF",
            "MACD.signal.color": "#E5A95C",
            "MACD.histogram.color": "#00BFA5",
          },
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      const container = document.getElementById(chartId.current);
      if (container) container.innerHTML = "";
    };
  }, [symbol]);

  return (
    <div className="bg-[#0B0E11] border border-[#2A2E39] rounded-lg p-0
                    w-full h-[60vh] sm:h-[70vh] md:h-[80vh] lg:h-[650px]
                    overflow-hidden">

      <div id={chartId.current} className="w-full h-full"></div>
    </div>
  );
};
   