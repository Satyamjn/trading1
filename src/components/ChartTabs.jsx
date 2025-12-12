export const ChartTabs = ({ active = "chart", setActive }) => {
  const tabs = ["차트", "깊이", "AI 분석"];

  return (
    <div className="flex items-center gap-6 border-b border-border mb-4 pb-2">
      {tabs.map((t) => (
        <button
          key={t}
          className={`text-sm ${
            active === t ? "text-primary" : "text-muted-foreground"
          }`}
          onClick={() => setActive(t)}
        >
          {t}
        </button>
      ))}

      <div className="ml-auto flex items-center gap-2 text-xs">
        <button className="px-2 py-1 bg-secondary rounded">1분</button>
        <button className="px-2 py-1 bg-secondary rounded">5분</button>
        <button className="px-2 py-1 bg-primary text-primary-foreground rounded">
          15분
        </button>
        <button className="px-2 py-1 bg-secondary rounded">1시간</button>
        <button className="px-2 py-1 bg-secondary rounded">4시간</button>
        <button className="px-2 py-1 bg-secondary rounded">1일</button>
      </div>
    </div>
  );
};
