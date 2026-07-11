import React, { useState, useMemo } from "react";
import {
  LayoutDashboard, Search, Star, BarChart3, Newspaper, GitCompare,
  Settings as SettingsIcon, Calendar, Bell, Moon, Sun, ChevronLeft,
  TrendingUp, TrendingDown, Sparkles, Shield, Target, ArrowUpRight,
  ArrowDownRight, Plus, X, ChevronDown, User, LogOut, Lock, Mail,
  Globe, DollarSign, CreditCard, Check, AlertTriangle, Send, Zap,
  Award, Activity, Eye, EyeOff, ChevronRight
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, RadialBarChart, RadialBar, PolarAngleAxis
} from "recharts";

/* ================= DESIGN TOKENS ================= */
const C = {
  bg: "#0F1115",
  bg2: "#171A1F",
  bg3: "#1C2029",
  border: "#242832",
  gold: "#D4AF37",
  goldLight: "#F5D67B",
  goldDark: "#B08D11",
  text: "#FFFFFF",
  textSec: "#8B92A3",
  textTer: "#5A6072",
  success: "#22C55E",
  danger: "#EF4444",
  info: "#3B82F6",
};

/* ================= MOCK DATA ================= */
const genSeries = (base, len = 30, vol = 0.02) => {
  let v = base;
  const out = [];
  for (let i = 0; i < len; i++) {
    v = v * (1 + (Math.random() - 0.48) * vol);
    out.push({ t: i, p: Math.round(v * 100) / 100 });
  }
  return out;
};

const STOCKS = [
  { ticker: "NVDA", name: "NVIDIA Corporation", sector: "Technology", industry: "Semiconductors", price: 187.52, change: 4.53, changePct: 2.48, aiScore: 92, trend: "Strong Bullish", high52: 195.95, low52: 108.13, vol: "45.28M", mcap: "$4.63T", pe: 66.21, div: 0.03, ceo: "Jensen Huang", employees: "29,600", website: "nvidia.com", buyZoneLo: 171, buyZoneHi: 176, fairValue: 181, risk: "Medium", confidence: 87 },
  { ticker: "TSLA", name: "Tesla, Inc.", sector: "Consumer Cyclical", industry: "Auto Manufacturers", price: 175.32, change: -5.65, changePct: -3.12, aiScore: 68, trend: "Neutral", high52: 299.29, low52: 138.80, vol: "98.4M", mcap: "$558B", pe: 71.4, div: 0.0, ceo: "Elon Musk", employees: "140,473", website: "tesla.com", buyZoneLo: 160, buyZoneHi: 168, fairValue: 172, risk: "High", confidence: 61 },
  { ticker: "MSFT", name: "Microsoft Corp.", sector: "Technology", industry: "Software", price: 428.80, change: 6.34, changePct: 1.50, aiScore: 92, trend: "Bullish", high52: 468.35, low52: 362.90, vol: "18.9M", mcap: "$3.19T", pe: 35.8, div: 0.68, ceo: "Satya Nadella", employees: "228,000", website: "microsoft.com", buyZoneLo: 405, buyZoneHi: 418, fairValue: 432, risk: "Low", confidence: 90 },
  { ticker: "RKLB", name: "Rocket Lab USA", sector: "Industrials", industry: "Aerospace", price: 5.92, change: 0.49, changePct: 9.21, aiScore: 78, trend: "Bullish", high52: 6.85, low52: 2.11, vol: "22.1M", mcap: "$9.4B", pe: null, div: 0, ceo: "Peter Beck", employees: "2,300", website: "rocketlabusa.com", buyZoneLo: 5.1, buyZoneHi: 5.5, fairValue: 6.0, risk: "High", confidence: 74 },
  { ticker: "VOO", name: "Vanguard S&P 500 ETF", sector: "Fund", industry: "Index ETF", price: 512.30, change: 3.10, changePct: 0.61, aiScore: 91, trend: "Bullish", high52: 540.10, low52: 420.20, vol: "3.9M", mcap: "$1.2T", pe: 24.1, div: 1.3, ceo: "—", employees: "—", website: "vanguard.com", buyZoneLo: 495, buyZoneHi: 505, fairValue: 515, risk: "Low", confidence: 93 },
  { ticker: "GOOGL", name: "Alphabet Inc.", sector: "Communication", industry: "Internet Content", price: 178.44, change: 1.02, changePct: 0.58, aiScore: 92, trend: "Bullish", high52: 201.42, low52: 130.67, vol: "24.6M", mcap: "$2.19T", pe: 27.3, div: 0.44, ceo: "Sundar Pichai", employees: "182,502", website: "abc.xyz", buyZoneLo: 168, buyZoneHi: 174, fairValue: 182, risk: "Low", confidence: 88 },
  { ticker: "COST", name: "Costco Wholesale", sector: "Consumer Defensive", industry: "Discount Stores", price: 912.10, change: -2.30, changePct: -0.25, aiScore: 89, trend: "Bullish", high52: 971.42, low52: 743.13, vol: "1.8M", mcap: "$404B", pe: 52.1, div: 0.51, ceo: "Ron Vachris", employees: "333,000", website: "costco.com", buyZoneLo: 870, buyZoneHi: 895, fairValue: 920, risk: "Low", confidence: 85 },
  { ticker: "AMD", name: "Advanced Micro Devices", sector: "Technology", industry: "Semiconductors", price: 154.02, change: 2.11, changePct: 1.39, aiScore: 84, trend: "Bullish", high52: 187.28, low52: 93.12, vol: "38.2M", mcap: "$249B", pe: 112.3, div: 0, ceo: "Lisa Su", employees: "26,000", website: "amd.com", buyZoneLo: 142, buyZoneHi: 149, fairValue: 158, risk: "Medium", confidence: 79 },
  { ticker: "PLTR", name: "Palantir Technologies", sector: "Technology", industry: "Software", price: 21.34, change: 1.29, changePct: 6.45, aiScore: 75, trend: "Bullish", high52: 29.83, low52: 14.16, vol: "56.3M", mcap: "$46.9B", pe: 210.4, div: 0, ceo: "Alex Karp", employees: "3,720", website: "palantir.com", buyZoneLo: 18.5, buyZoneHi: 20, fairValue: 22, risk: "High", confidence: 66 },
];
const bySymbol = Object.fromEntries(STOCKS.map(s => [s.ticker, s]));

const NEWS = [
  { id: 1, title: "NVIDIA Surges on Strong AI Demand and Analyst Upgrades", time: "2h ago", sentiment: "Positive", summary: "Analysts raised price targets after AI demand commentary topped expectations, citing strong data-center order momentum heading into the back half of the year." },
  { id: 2, title: "NVIDIA Announces New AI Chip for Next-Gen Data Centers", time: "6h ago", sentiment: "Positive", summary: "The Blackwell Ultra platform promises significant efficiency gains for large-scale AI training and inference workloads across hyperscaler customers." },
  { id: 3, title: "Semiconductor Stocks Rally on Tech Optimism", time: "1d ago", sentiment: "Neutral", summary: "Broad sector strength as investors rotate back into chipmakers ahead of earnings season, with mixed reactions to recent export policy commentary." },
  { id: 4, title: "NVIDIA CEO Sells Shares Worth $7.2M", time: "2d ago", sentiment: "Negative", summary: "The sale was executed under a pre-arranged 10b5-1 trading plan disclosed earlier this year, and does not appear tied to new material information." },
  { id: 5, title: "Tesla Deliveries Miss Street Estimates for the Quarter", time: "3d ago", sentiment: "Negative", summary: "Softer-than-expected delivery numbers reignited concerns over demand in key markets, though management pointed to a stronger pipeline ahead." },
  { id: 6, title: "Fed Signals Steady Rates Through Next Quarter", time: "4d ago", sentiment: "Neutral", summary: "Policymakers held their outlook largely unchanged, giving markets a clearer read on the rate path for growth stocks over the coming months." },
];

const AI_REASONS = [
  { icon: "trend", text: "Strong earnings growth and guidance", detail: "Revenue and EPS beat consensus for the third consecutive quarter" },
  { icon: "target", text: "High demand for AI chips", detail: "Data-center segment revenue up sharply year over year" },
  { icon: "shield", text: "Institutions are increasing positions", detail: "13F filings show net institutional buying over the past quarter" },
  { icon: "zap", text: "Technical breakout above key resistance", detail: "Price cleared the 50-day moving average on above-average volume" },
  { icon: "award", text: "Positive sentiment in semiconductor sector", detail: "Peer group showing correlated strength across the industry" },
];

const WHY_MOVING = [
  { icon: "trend", title: "Strong Q1 Earnings", detail: "NVDA reported stronger-than-expected revenue estimates, beating analyst forecasts." },
  { icon: "zap", title: "AI Demand Surge", detail: "Major cloud providers continue to increase orders for NVDA's H100 and Blackwell chips." },
  { icon: "award", title: "Analyst Upgrades", detail: "Multiple analysts raised price targets, citing long-term growth potential and data center demand." },
  { icon: "trend", title: "Sector Strength", detail: "The semiconductor sector is outperforming the overall market today." },
  { icon: "shield", title: "Institutional Buying", detail: "Large institutions increased their positions in NVDA over the past week." },
];

const iconFor = (name) => ({
  trend: TrendingUp, target: Target, shield: Shield, zap: Zap, award: Award,
}[name] || Sparkles);

/* ================= SMALL UI PRIMITIVES ================= */
const Card = ({ children, className = "", ...p }) => (
  <div
    className={`rounded-2xl border backdrop-blur-xl ${className}`}
    style={{ background: "rgba(23,26,31,0.72)", borderColor: C.border, boxShadow: "0 8px 32px rgba(0,0,0,0.35)" }}
    {...p}
  >
    {children}
  </div>
);

const Pill = ({ children, tone = "neutral" }) => {
  const tones = {
    positive: { bg: "rgba(34,197,94,0.12)", fg: C.success },
    negative: { bg: "rgba(239,68,68,0.12)", fg: C.danger },
    neutral: { bg: "rgba(139,146,163,0.12)", fg: C.textSec },
    gold: { bg: "rgba(212,175,55,0.14)", fg: C.gold },
    info: { bg: "rgba(59,130,246,0.12)", fg: C.info },
  };
  const t = tones[tone];
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: t.bg, color: t.fg }}>
      {children}
    </span>
  );
};

const GoldButton = ({ children, className = "", icon: Icon, ...p }) => (
  <button
    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:brightness-110 active:scale-[0.98] ${className}`}
    style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`, color: "#0F1115" }}
    {...p}
  >
    {Icon && <Icon size={16} />}
    {children}
  </button>
);

const GhostButton = ({ children, className = "", icon: Icon, ...p }) => (
  <button
    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm border transition-all duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37] ${className}`}
    style={{ borderColor: C.border, color: C.textSec }}
    {...p}
  >
    {Icon && <Icon size={16} />}
    {children}
  </button>
);

const MiniSpark = ({ data, positive }) => (
  <ResponsiveContainer width="100%" height={44}>
    <AreaChart data={data}>
      <defs>
        <linearGradient id={`spark-${positive ? "up" : "down"}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={positive ? C.success : C.danger} stopOpacity={0.35} />
          <stop offset="100%" stopColor={positive ? C.success : C.danger} stopOpacity={0} />
        </linearGradient>
      </defs>
      <Area type="monotone" dataKey="p" stroke={positive ? C.success : C.danger} strokeWidth={2} fill={`url(#spark-${positive ? "up" : "down"})`} />
    </AreaChart>
  </ResponsiveContainer>
);

/* ================= NAV ================= */
const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "search", label: "Search", icon: Search },
  { key: "market", label: "Market", icon: Activity },
  { key: "watchlist", label: "Watchlist", icon: Star },
  { key: "ai", label: "AI Analysis", icon: BarChart3 },
  { key: "news", label: "News", icon: Newspaper },
  { key: "compare", label: "Compare", icon: GitCompare },
  { key: "calendar", label: "Calendar", icon: Calendar },
  { key: "settings", label: "Settings", icon: SettingsIcon },
];

function Sidebar({ page, setPage, collapsed, setCollapsed }) {
  return (
    <aside
      className="h-screen sticky top-0 flex flex-col border-r shrink-0 transition-all duration-300"
      style={{ background: C.bg2, borderColor: C.border, width: collapsed ? 84 : 248 }}
    >
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})` }}>
          <Sparkles size={18} color="#0F1115" />
        </div>
        {!collapsed && <span className="font-semibold text-lg tracking-tight" style={{ color: C.text, fontFamily: "Georgia, serif" }}>StockSense <span style={{ color: C.gold }}>AI</span></span>}
      </div>
      <nav className="flex-1 px-3 space-y-1 mt-2">
        {NAV.map(item => {
          const active = page === item.key;
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => setPage(item.key)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={{
                background: active ? "rgba(212,175,55,0.12)" : "transparent",
                color: active ? C.gold : C.textSec,
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
              {active && !collapsed && <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: C.gold }} />}
            </button>
          );
        })}
      </nav>
      <div className="px-3 pb-5">
        <button onClick={() => setCollapsed(c => !c)} className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors" style={{ color: C.textTer, background: "rgba(255,255,255,0.03)" }}>
          <ChevronLeft size={14} className="transition-transform duration-300" style={{ transform: collapsed ? "rotate(180deg)" : "none" }} />
          {!collapsed && "Collapse"}
        </button>
      </div>
    </aside>
  );
}

function Topbar({ page, setPage, dark, setDark }) {
  const titles = { dashboard: "Dashboard", search: "Search", market: "Market", watchlist: "Watchlist", ai: "AI Analysis", news: "News", compare: "Compare Stocks", calendar: "Calendar", settings: "Settings", profile: "Profile", stock: "Stock Detail" };
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-8 py-4 border-b backdrop-blur-xl" style={{ background: "rgba(15,17,21,0.85)", borderColor: C.border }}>
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold" style={{ color: C.text }}>{titles[page] || ""}</h1>
      </div>
      <div className="flex-1 max-w-md relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: C.textTer }} />
        <input
          onFocus={() => setPage("search")}
          placeholder="Search stock or company..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none border transition-colors focus:border-[#D4AF37]"
          style={{ background: C.bg3, borderColor: C.border, color: C.text }}
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "rgba(34,197,94,0.1)", color: C.success }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: C.success }} /> US Market Open
        </div>
        <button onClick={() => setDark(d => !d)} className="w-9 h-9 rounded-xl flex items-center justify-center border transition-colors" style={{ borderColor: C.border, color: C.textSec }}>
          {dark ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <button className="w-9 h-9 rounded-xl flex items-center justify-center border relative transition-colors" style={{ borderColor: C.border, color: C.textSec }}>
          <Bell size={16} />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ background: C.gold }} />
        </button>
        <button onClick={() => setPage("profile")} className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs" style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`, color: "#0F1115" }}>
          P
        </button>
      </div>
    </div>
  );
}

/* ================= DASHBOARD ================= */
function FearGreed({ value = 74 }) {
  const data = [{ v: value, fill: C.gold }];
  const label = value > 75 ? "Extreme Greed" : value > 55 ? "Greed" : value > 45 ? "Neutral" : value > 25 ? "Fear" : "Extreme Fear";
  return (
    <div className="flex items-center gap-4">
      <div className="relative w-20 h-20">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="70%" outerRadius="100%" data={data} startAngle={90} endAngle={-270}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar background={{ fill: "rgba(255,255,255,0.06)" }} dataKey="v" cornerRadius={20} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center text-lg font-bold" style={{ color: C.gold }}>{value}</div>
      </div>
      <div>
        <div className="text-xs" style={{ color: C.textTer }}>Fear & Greed Index</div>
        <div className="text-sm font-semibold" style={{ color: C.gold }}>{label}</div>
        <div className="text-[11px]" style={{ color: C.textTer }}>Last updated 1 min ago</div>
      </div>
    </div>
  );
}

function StockRow({ s, onOpen, extra }) {
  const pos = s.changePct >= 0;
  return (
    <button onClick={() => onOpen(s.ticker)} className="w-full flex items-center gap-4 p-3 rounded-xl transition-colors text-left" style={{}} onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0" style={{ background: C.bg3, color: C.gold }}>{s.ticker.slice(0, 4)}</div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold truncate" style={{ color: C.text }}>{s.ticker}</div>
        <div className="text-xs truncate" style={{ color: C.textTer }}>{s.name}</div>
      </div>
      {extra}
      <div className="text-right">
        <div className="text-sm font-semibold" style={{ color: C.text }}>${s.price.toFixed(2)}</div>
        <div className="text-xs font-medium flex items-center gap-0.5 justify-end" style={{ color: pos ? C.success : C.danger }}>
          {pos ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{Math.abs(s.changePct).toFixed(2)}%
        </div>
      </div>
    </button>
  );
}

function Dashboard({ openStock, setPage }) {
  const gainers = [...STOCKS].sort((a, b) => b.changePct - a.changePct).slice(0, 4);
  const losers = [...STOCKS].sort((a, b) => a.changePct - b.changePct).slice(0, 3);
  const highVol = [...STOCKS].sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct)).slice(0, 4);
  const recommended = [...STOCKS].sort((a, b) => b.aiScore - a.aiScore).slice(0, 5);

  return (
    <div className="p-8 space-y-6">
      <div>
        <div className="text-2xl font-semibold" style={{ color: C.text, fontFamily: "Georgia, serif" }}>Good evening, <span style={{ color: C.gold }}>Punyawat</span> 👋</div>
        <div className="text-sm mt-1" style={{ color: C.textSec }}>Here's what's happening in the market today.</div>
      </div>

      <div className="grid grid-cols-4 gap-5">
        <Card className="p-5"><div className="text-xs mb-2" style={{ color: C.textTer }}>US Market</div><Pill tone="positive">OPEN</Pill><div className="text-xs mt-2" style={{ color: C.textSec }}>Closes in 02:35:45</div><div className="text-[11px]" style={{ color: C.textTer }}>4:00 PM EDT</div></Card>
        <Card className="p-5"><div className="text-xs mb-2" style={{ color: C.textTer }}>SET Market</div><Pill tone="neutral">CLOSED</Pill><div className="text-xs mt-2" style={{ color: C.textSec }}>Opens in 15:35:45</div><div className="text-[11px]" style={{ color: C.textTer }}>10:00 AM GMT+7</div></Card>
        <Card className="p-5 col-span-2 flex items-center"><FearGreed value={74} /></Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold" style={{ color: C.text }}>Market Overview</div>
          <button className="text-xs font-medium flex items-center gap-1" style={{ color: C.gold }} onClick={() => setPage("market")}>View All <ChevronRight size={12} /></button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[{ n: "S&P 500", v: "5,325.89", c: 1.23 }, { n: "NASDAQ", v: "16,745.30", c: 1.78 }, { n: "DJIA", v: "39,872.99", c: 0.89 }, { n: "SET Index", v: "1,368.15", c: -0.45 }].map(m => (
            <div key={m.n} className="p-3 rounded-xl" style={{ background: C.bg3 }}>
              <div className="text-xs mb-1" style={{ color: C.textTer }}>{m.n}</div>
              <div className="text-base font-semibold" style={{ color: C.text }}>{m.v}</div>
              <div className="text-xs font-medium" style={{ color: m.c >= 0 ? C.success : C.danger }}>{m.c >= 0 ? "+" : ""}{m.c}%</div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold" style={{ color: C.text }}>Trending Stocks <span style={{ color: C.textTer, fontWeight: 400 }}>Today</span></div>
          <button className="text-xs font-medium flex items-center gap-1" style={{ color: C.gold }}>View All <ChevronRight size={12} /></button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {STOCKS.slice(0, 4).map(s => {
            const pos = s.changePct >= 0;
            return (
              <button key={s.ticker} onClick={() => openStock(s.ticker)} className="p-4 rounded-xl text-left transition-colors" style={{ background: C.bg3 }}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-sm font-semibold" style={{ color: C.text }}>{s.ticker}</div>
                    <div className="text-[11px]" style={{ color: C.textTer }}>{s.name}</div>
                  </div>
                </div>
                <MiniSpark data={genSeries(s.price)} positive={pos} />
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-semibold" style={{ color: C.text }}>${s.price}</span>
                  <span className="text-xs font-medium" style={{ color: pos ? C.success : C.danger }}>{pos ? "+" : ""}{s.changePct}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: C.text }}><TrendingUp size={16} color={C.success} />Top Gainers</div>
          <div className="space-y-1">{gainers.map(s => <StockRow key={s.ticker} s={s} onOpen={openStock} />)}</div>
        </Card>
        <Card className="p-5">
          <div className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: C.text }}><TrendingDown size={16} color={C.danger} />Top Losers</div>
          <div className="space-y-1">{losers.map(s => <StockRow key={s.ticker} s={s} onOpen={openStock} />)}</div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold flex items-center gap-2" style={{ color: C.text }}><Sparkles size={16} color={C.gold} />AI Recommended Long-Term Stocks</div>
          <button className="text-xs font-medium flex items-center gap-1" style={{ color: C.gold }}>View All <ChevronRight size={12} /></button>
        </div>
        <div className="grid grid-cols-5 gap-4">
          {recommended.map(s => (
            <button key={s.ticker} onClick={() => openStock(s.ticker)} className="p-4 rounded-xl text-left" style={{ background: C.bg3 }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold" style={{ color: C.text }}>{s.ticker}</span>
                <span className="text-xs font-bold" style={{ color: C.gold }}>{s.aiScore}</span>
              </div>
              <div className="text-[11px] mb-2" style={{ color: C.textTer }}>{s.name}</div>
              <div className="h-1.5 rounded-full w-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="h-1.5 rounded-full" style={{ width: `${s.aiScore}%`, background: `linear-gradient(90deg, ${C.goldDark}, ${C.gold})` }} />
              </div>
              <div className="text-[10px] mt-1" style={{ color: C.textTer }}>Score {s.aiScore}/100</div>
            </button>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: C.text }}><Zap size={16} color={C.gold} />High Volatility Stocks</div>
          <div className="grid grid-cols-2 gap-3">
            {highVol.map(s => {
              const pos = s.changePct >= 0;
              return (
                <button key={s.ticker} onClick={() => openStock(s.ticker)} className="p-3 rounded-xl text-left flex items-center gap-3" style={{ background: C.bg3 }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: pos ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)" }}>
                    {pos ? <TrendingUp size={14} color={C.success} /> : <TrendingDown size={14} color={C.danger} />}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate" style={{ color: C.text }}>{s.ticker}</div>
                    <div className="text-xs font-medium" style={{ color: pos ? C.success : C.danger }}>{pos ? "+" : ""}{s.changePct}%</div>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-sm font-semibold mb-3" style={{ color: C.text }}>Recent AI Insights</div>
          <div className="space-y-3">
            {AI_REASONS.slice(0, 3).map((r, i) => {
              const Icon = iconFor(r.icon);
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(212,175,55,0.12)" }}><Icon size={13} color={C.gold} /></div>
                  <div>
                    <div className="text-xs font-medium" style={{ color: C.text }}>{r.text}</div>
                    <div className="text-[11px]" style={{ color: C.textTer }}>NVDA · {r.detail}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm font-semibold" style={{ color: C.text }}>Latest Market News</div>
          <button onClick={() => setPage("news")} className="text-xs font-medium flex items-center gap-1" style={{ color: C.gold }}>View All <ChevronRight size={12} /></button>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {NEWS.slice(0, 3).map(n => (
            <div key={n.id} className="p-4 rounded-xl" style={{ background: C.bg3 }}>
              <Pill tone={n.sentiment === "Positive" ? "positive" : n.sentiment === "Negative" ? "negative" : "neutral"}>{n.sentiment}</Pill>
              <div className="text-sm font-medium mt-2 leading-snug" style={{ color: C.text }}>{n.title}</div>
              <div className="text-[11px] mt-2" style={{ color: C.textTer }}>{n.time}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ================= SEARCH ================= */
function SearchPage({ openStock }) {
  const [q, setQ] = useState("");
  const filtered = STOCKS.filter(s => s.ticker.toLowerCase().includes(q.toLowerCase()) || s.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="p-8 space-y-6">
      <div className="relative max-w-xl">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: C.textTer }} />
        <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search by ticker or company name..." className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-sm outline-none border focus:border-[#D4AF37]" style={{ background: C.bg2, borderColor: C.border, color: C.text }} />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {filtered.map(s => {
          const pos = s.changePct >= 0;
          return (
            <Card key={s.ticker} className="p-4 cursor-pointer hover:brightness-110 transition-all" onClick={() => openStock(s.ticker)}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-sm font-semibold" style={{ color: C.text }}>{s.ticker}</div>
                  <div className="text-[11px]" style={{ color: C.textTer }}>{s.name}</div>
                </div>
                <Pill tone="gold">AI {s.aiScore}</Pill>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold" style={{ color: C.text }}>${s.price}</span>
                <span className="text-xs font-medium flex items-center gap-0.5" style={{ color: pos ? C.success : C.danger }}>{pos ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{Math.abs(s.changePct)}%</span>
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && <div className="col-span-3 text-center py-16 text-sm" style={{ color: C.textTer }}>No stocks match "{q}"</div>}
      </div>
    </div>
  );
}

/* ================= MARKET ================= */
function MarketPage({ openStock }) {
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-4 gap-5">
        {[{ n: "S&P 500", v: "5,325.89", c: 1.23 }, { n: "NASDAQ", v: "16,745.30", c: 1.78 }, { n: "DJIA", v: "39,872.99", c: 0.89 }, { n: "SET Index", v: "1,368.15", c: -0.45 }].map(m => (
          <Card key={m.n} className="p-5">
            <div className="text-xs mb-1" style={{ color: C.textTer }}>{m.n}</div>
            <div className="text-xl font-semibold" style={{ color: C.text }}>{m.v}</div>
            <div className="text-xs font-medium mt-1" style={{ color: m.c >= 0 ? C.success : C.danger }}>{m.c >= 0 ? "+" : ""}{m.c}% today</div>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <div className="text-sm font-semibold mb-3" style={{ color: C.text }}>All Stocks</div>
        <div className="grid grid-cols-2 gap-1">{STOCKS.map(s => <StockRow key={s.ticker} s={s} onOpen={openStock} />)}</div>
      </Card>
    </div>
  );
}

/* ================= STOCK DETAIL ================= */
function StockDetail({ ticker, setPage, watchlist, toggleWatch }) {
  const [tab, setTab] = useState("chart");
  const [range, setRange] = useState("1D");
  const s = bySymbol[ticker] || STOCKS[0];
  const pos = s.changePct >= 0;
  const chart = useMemo(() => genSeries(s.price * 0.96, 60, 0.015), [ticker, range]);
  const inWatch = watchlist.includes(s.ticker);

  return (
    <div className="p-8 space-y-6">
      <button onClick={() => setPage("dashboard")} className="text-xs font-medium flex items-center gap-1" style={{ color: C.textSec }}><ChevronLeft size={14} /> Back</button>

      <Card className="p-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-semibold" style={{ color: C.text, fontFamily: "Georgia, serif" }}>{s.name}</h2>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs" style={{ color: C.textTer }}>NASDAQ: {s.ticker}</span>
              <Pill tone="neutral">{s.sector}</Pill>
              <Pill tone="neutral">{s.industry}</Pill>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold" style={{ color: C.text }}>${s.price.toFixed(2)}</span>
              <span className="text-sm font-semibold flex items-center gap-1" style={{ color: pos ? C.success : C.danger }}>
                {pos ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}{s.change.toFixed(2)} ({pos ? "+" : ""}{s.changePct.toFixed(2)}%)
              </span>
            </div>
            <div className="text-xs mt-1" style={{ color: C.textTer }}>Today · Jul 10, 2026 2:24 PM EDT</div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="text-right">
              <div className="text-xs" style={{ color: C.textTer }}>AI Score</div>
              <div className="text-2xl font-bold" style={{ color: C.gold }}>{s.aiScore}<span className="text-sm" style={{ color: C.textTer }}>/100</span></div>
            </div>
            <div className="flex gap-2">
              <GoldButton icon={Star} onClick={() => toggleWatch(s.ticker)}>{inWatch ? "In Watchlist" : "Watchlist"}</GoldButton>
              <GhostButton icon={Bell}>Set Alert</GhostButton>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4 mt-6 pt-6 border-t" style={{ borderColor: C.border }}>
          {[["Today's High", `$${s.price + 0.63}`], ["Today's Low", `$${(s.price - 5.17).toFixed(2)}`], ["52W High", `$${s.high52}`], ["52W Low", `$${s.low52}`], ["Volume", s.vol]].map(([l, v]) => (
            <div key={l}><div className="text-[11px]" style={{ color: C.textTer }}>{l}</div><div className="text-sm font-semibold mt-0.5" style={{ color: C.text }}>{v}</div></div>
          ))}
        </div>
      </Card>

      <div className="flex gap-1 border-b" style={{ borderColor: C.border }}>
        {["chart", "analysis", "financials", "news", "profile"].map(t => (
          <button key={t} onClick={() => setTab(t)} className="px-4 py-2.5 text-sm font-medium capitalize border-b-2 -mb-px transition-colors" style={{ borderColor: tab === t ? C.gold : "transparent", color: tab === t ? C.gold : C.textSec }}>
            {t === "chart" ? "Overview" : t === "analysis" ? "AI Analysis" : t}
          </button>
        ))}
      </div>

      {tab === "chart" && (
        <div className="grid grid-cols-3 gap-6">
          <Card className="p-5 col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-1">
                {["1D", "1W", "1M", "3M", "YTD", "1Y", "5Y", "All"].map(r => (
                  <button key={r} onClick={() => setRange(r)} className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: range === r ? "rgba(212,175,55,0.14)" : "transparent", color: range === r ? C.gold : C.textTer }}>{r}</button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="detailGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={C.gold} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={C.gold} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
                <XAxis dataKey="t" hide />
                <YAxis domain={["auto", "auto"]} hide />
                <Tooltip contentStyle={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 12, fontSize: 12 }} labelStyle={{ display: "none" }} formatter={v => [`$${v}`, "Price"]} />
                <Area type="monotone" dataKey="p" stroke={C.gold} strokeWidth={2} fill="url(#detailGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
          <Card className="p-5">
            <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Company Info</div>
            <div className="space-y-3">
              {[["CEO", s.ceo], ["Employees", s.employees], ["Sector", s.sector], ["Industry", s.industry], ["P/E Ratio", s.pe ?? "—"], ["Dividend Yield", `${s.div}%`], ["Website", s.website]].map(([l, v]) => (
                <div key={l} className="flex items-center justify-between text-xs"><span style={{ color: C.textTer }}>{l}</span><span className="font-medium" style={{ color: l === "Website" ? C.gold : C.text }}>{v}</span></div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === "analysis" && <AIAnalysisBody s={s} setPage={setPage} />}

      {tab === "news" && (
        <div className="grid grid-cols-2 gap-4">
          {NEWS.map(n => (
            <Card key={n.id} className="p-4">
              <Pill tone={n.sentiment === "Positive" ? "positive" : n.sentiment === "Negative" ? "negative" : "neutral"}>{n.sentiment}</Pill>
              <div className="text-sm font-medium mt-2" style={{ color: C.text }}>{n.title}</div>
              <div className="text-xs mt-2 leading-relaxed" style={{ color: C.textSec }}>{n.summary}</div>
              <div className="text-[11px] mt-2" style={{ color: C.textTer }}>{n.time}</div>
            </Card>
          ))}
        </div>
      )}

      {tab === "financials" && (
        <Card className="p-5">
          <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Key Financials</div>
          <div className="grid grid-cols-4 gap-4">
            {[["Market Cap", s.mcap], ["P/E Ratio", s.pe ?? "—"], ["Dividend Yield", `${s.div}%`], ["52W Range", `$${s.low52} - $${s.high52}`]].map(([l, v]) => (
              <div key={l} className="p-4 rounded-xl" style={{ background: C.bg3 }}><div className="text-[11px]" style={{ color: C.textTer }}>{l}</div><div className="text-base font-semibold mt-1" style={{ color: C.text }}>{v}</div></div>
            ))}
          </div>
        </Card>
      )}

      {tab === "profile" && (
        <Card className="p-6">
          <div className="text-sm leading-relaxed" style={{ color: C.textSec }}>
            {s.name} operates in the {s.industry.toLowerCase()} industry within the {s.sector.toLowerCase()} sector, led by CEO {s.ceo}. The company employs approximately {s.employees} people and trades under the ticker {s.ticker} on NASDAQ.
          </div>
        </Card>
      )}
    </div>
  );
}

/* ================= AI ANALYSIS ================= */
function AIAnalysisBody({ s, setPage }) {
  return (
    <div className="grid grid-cols-3 gap-6">
      <Card className="p-6 col-span-2">
        <div className="text-sm font-semibold mb-5" style={{ color: C.text }}>AI Analysis Summary</div>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <div className="text-[11px]" style={{ color: C.textTer }}>AI Buy Score</div>
            <div className="text-3xl font-bold mt-1" style={{ color: C.gold }}>{s.aiScore}<span className="text-sm" style={{ color: C.textTer }}>/100</span></div>
            <div className="h-1.5 rounded-full w-full mt-2" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-1.5 rounded-full" style={{ width: `${s.aiScore}%`, background: `linear-gradient(90deg, ${C.goldDark}, ${C.gold})` }} />
            </div>
          </div>
          <div>
            <div className="text-[11px]" style={{ color: C.textTer }}>Trend</div>
            <div className="text-lg font-semibold mt-1 flex items-center gap-1.5" style={{ color: C.success }}><TrendingUp size={16} />{s.trend}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ v: s.confidence, fill: C.info }]} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background={{ fill: "rgba(255,255,255,0.06)" }} dataKey="v" cornerRadius={20} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold" style={{ color: C.info }}>{s.confidence}%</div>
            </div>
            <div><div className="text-[11px]" style={{ color: C.textTer }}>Confidence</div></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl" style={{ background: C.bg3 }}><div className="text-[11px]" style={{ color: C.textTer }}>Estimated Buy Zone</div><div className="text-base font-semibold mt-1" style={{ color: C.text }}>${s.buyZoneLo} – ${s.buyZoneHi}</div></div>
          <div className="p-4 rounded-xl" style={{ background: C.bg3 }}><div className="text-[11px]" style={{ color: C.textTer }}>Estimated Fair Value</div><div className="text-base font-semibold mt-1" style={{ color: C.text }}>${s.fairValue}</div></div>
          <div className="p-4 rounded-xl" style={{ background: C.bg3 }}>
            <div className="text-[11px]" style={{ color: C.textTer }}>Risk Level</div>
            <div className="text-base font-semibold mt-1" style={{ color: s.risk === "High" ? C.danger : s.risk === "Medium" ? C.gold : C.success }}>{s.risk}</div>
          </div>
        </div>
        <div className="text-sm font-semibold mb-3" style={{ color: C.text }}>AI Summary</div>
        <p className="text-sm leading-relaxed mb-5" style={{ color: C.textSec }}>
          {s.ticker} shows {s.trend.toLowerCase()} momentum backed by strong fundamentals and favorable sector positioning. The current price sits {s.price > s.fairValue ? "above" : "near or below"} our estimated fair value, with {s.confidence}% model confidence based on earnings trends, institutional flows, and technical signals.
        </p>
        <div className="text-sm font-semibold mb-3" style={{ color: C.text }}>Reasons</div>
        <div className="space-y-3">
          {AI_REASONS.map((r, i) => {
            const Icon = iconFor(r.icon);
            return (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5" style={{ background: "rgba(34,197,94,0.12)" }}><Check size={12} color={C.success} /></div>
                <div><div className="text-sm font-medium" style={{ color: C.text }}>{r.text}</div><div className="text-xs" style={{ color: C.textTer }}>{r.detail}</div></div>
              </div>
            );
          })}
        </div>
        <div className="flex items-start gap-2 mt-6 p-3 rounded-xl" style={{ background: "rgba(212,175,55,0.06)", border: `1px solid rgba(212,175,55,0.2)` }}>
          <AlertTriangle size={14} color={C.gold} className="mt-0.5 shrink-0" />
          <span className="text-[11px] leading-relaxed" style={{ color: C.textSec }}>This AI-generated analysis is for informational purposes only and does not constitute financial advice. Past performance does not guarantee future results.</span>
        </div>
      </Card>

      <Card className="p-6">
        <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Historical Performance</div>
        <div className="space-y-4">
          <div><div className="text-[11px]" style={{ color: C.textTer }}>Average Return (1Y)</div><div className="text-xl font-bold" style={{ color: C.success }}>+24.8%</div></div>
          <div><div className="text-[11px]" style={{ color: C.textTer }}>Win Rate</div><div className="text-xl font-bold" style={{ color: C.text }}>72%</div></div>
          <div><div className="text-[11px]" style={{ color: C.textTer }}>Data from past</div><div className="text-sm font-medium" style={{ color: C.text }}>5 years</div></div>
        </div>
        <div className="text-[11px] mt-6 leading-relaxed" style={{ color: C.textTer }}>Informational performance generated from real historical price and fundamentals data.</div>
      </Card>
    </div>
  );
}

function AIAnalysisPage({ ticker, setPage }) {
  const s = bySymbol[ticker] || STOCKS[0];
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center gap-3">
        <div>
          <h2 className="text-xl font-semibold" style={{ color: C.text }}>{s.name}</h2>
          <span className="text-xs" style={{ color: C.textTer }}>NASDAQ: {s.ticker}</span>
        </div>
      </div>
      <AIAnalysisBody s={s} setPage={setPage} />
    </div>
  );
}

/* ================= NEWS ================= */
function NewsPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? NEWS : NEWS.filter(n => n.sentiment === filter);
  return (
    <div className="p-8 space-y-6">
      <div className="flex gap-2">
        {["All", "Positive", "Neutral", "Negative"].map(f => (
          <button key={f} onClick={() => setFilter(f)} className="px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors" style={{ borderColor: filter === f ? C.gold : C.border, color: filter === f ? C.gold : C.textSec, background: filter === f ? "rgba(212,175,55,0.08)" : "transparent" }}>{f}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-5">
        {filtered.map(n => (
          <Card key={n.id} className="p-5 hover:brightness-110 transition-all cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <Pill tone={n.sentiment === "Positive" ? "positive" : n.sentiment === "Negative" ? "negative" : "neutral"}>{n.sentiment}</Pill>
              <span className="text-[11px]" style={{ color: C.textTer }}>{n.time}</span>
            </div>
            <div className="text-base font-medium mb-2 leading-snug" style={{ color: C.text }}>{n.title}</div>
            <p className="text-sm leading-relaxed" style={{ color: C.textSec }}>{n.summary}</p>
            <div className="flex items-center gap-1.5 mt-4 text-xs font-medium" style={{ color: C.gold }}><Sparkles size={12} /> AI Summary</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ================= COMPARE ================= */
function ComparePage() {
  const [a, setA] = useState("NVDA");
  const [b, setB] = useState("AMD");
  const sa = bySymbol[a], sb = bySymbol[b];
  const rows = [
    ["AI Score", s => s.aiScore],
    ["Trend", s => s.trend],
    ["Market Cap", s => s.mcap],
    ["P/E Ratio", s => s.pe ?? "—"],
    ["Risk Level", s => s.risk],
    ["Dividend Yield", s => `${s.div}%`],
    ["Confidence", s => `${s.confidence}%`],
    ["Fair Value", s => `$${s.fairValue}`],
  ];
  const StockPicker = ({ value, onChange, exclude }) => (
    <select value={value} onChange={e => onChange(e.target.value)} className="px-3 py-2 rounded-xl text-sm font-semibold outline-none border" style={{ background: C.bg3, borderColor: C.border, color: C.text }}>
      {STOCKS.filter(s => s.ticker !== exclude).map(s => <option key={s.ticker} value={s.ticker}>{s.ticker}</option>)}
    </select>
  );
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-2 gap-6">
        {[[sa, a, setA, b], [sb, b, setB, a]].map(([s, val, setVal, ex], i) => (
          <Card key={i} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <StockPicker value={val} onChange={setVal} exclude={ex} />
              <Pill tone="gold">AI {s.aiScore}</Pill>
            </div>
            <div className="text-lg font-semibold" style={{ color: C.text }}>{s.name}</div>
            <div className="text-2xl font-bold mt-2" style={{ color: C.text }}>${s.price}</div>
            <MiniSpark data={genSeries(s.price)} positive={s.changePct >= 0} />
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Head to Head</div>
        <div className="space-y-1">
          {rows.map(([label, get]) => {
            const va = get(sa), vb = get(sb);
            const aWins = typeof va === "number" && typeof vb === "number" ? va > vb : null;
            return (
              <div key={label} className="grid grid-cols-3 items-center py-2.5 border-b last:border-0" style={{ borderColor: C.border }}>
                <div className="text-sm font-semibold text-right pr-4" style={{ color: aWins === true ? C.gold : C.text }}>{String(va)}</div>
                <div className="text-xs text-center" style={{ color: C.textTer }}>{label}</div>
                <div className="text-sm font-semibold pl-4" style={{ color: aWins === false ? C.gold : C.text }}>{String(vb)}</div>
              </div>
            );
          })}
        </div>
      </Card>
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center"><div className="text-xs mb-1" style={{ color: C.textTer }}>AI Recommendation</div><div className="text-sm font-semibold" style={{ color: C.gold }}>{sa.aiScore >= sb.aiScore ? sa.ticker : sb.ticker} is more attractive</div></Card>
        <Card className="p-4 text-center"><div className="text-xs mb-1" style={{ color: C.textTer }}>Growth Outlook</div><div className="text-sm font-semibold" style={{ color: C.text }}>{sa.confidence >= sb.confidence ? sa.ticker : sb.ticker} favored short-term</div></Card>
      </div>
    </div>
  );
}

/* ================= WATCHLIST ================= */
function WatchlistPage({ watchlist, toggleWatch, openStock }) {
  const [sort, setSort] = useState("score");
  const items = STOCKS.filter(s => watchlist.includes(s.ticker)).sort((a, b) => sort === "score" ? b.aiScore - a.aiScore : sort === "change" ? b.changePct - a.changePct : a.ticker.localeCompare(b.ticker));
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="text-sm" style={{ color: C.textSec }}>{items.length} stocks in your watchlist</div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="px-3 py-2 rounded-xl text-xs outline-none border" style={{ background: C.bg3, borderColor: C.border, color: C.text }}>
          <option value="score">Sort: AI Score</option>
          <option value="change">Sort: % Change</option>
          <option value="name">Sort: Name</option>
        </select>
      </div>
      {items.length === 0 ? (
        <Card className="p-16 text-center"><Star size={28} className="mx-auto mb-3" color={C.textTer} /><div className="text-sm" style={{ color: C.textSec }}>Your watchlist is empty. Add stocks from any detail page.</div></Card>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {items.map(s => {
            const pos = s.changePct >= 0;
            return (
              <Card key={s.ticker} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="cursor-pointer" onClick={() => openStock(s.ticker)}>
                    <div className="text-sm font-semibold" style={{ color: C.text }}>{s.ticker}</div>
                    <div className="text-[11px]" style={{ color: C.textTer }}>{s.name}</div>
                  </div>
                  <button onClick={() => toggleWatch(s.ticker)}><Star size={16} fill={C.gold} color={C.gold} /></button>
                </div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xl font-bold" style={{ color: C.text }}>${s.price}</span>
                  <span className="text-xs font-medium flex items-center gap-0.5" style={{ color: pos ? C.success : C.danger }}>{pos ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{Math.abs(s.changePct)}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <Pill tone="gold">AI {s.aiScore}</Pill>
                  <Pill tone={s.trend.includes("Bullish") ? "positive" : "neutral"}>{s.trend}</Pill>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ================= CALENDAR ================= */
function CalendarPage() {
  const events = [
    { d: "Jul 14", t: "NVDA Q2 Earnings Call", type: "Earnings" },
    { d: "Jul 16", t: "FOMC Rate Decision", type: "Macro" },
    { d: "Jul 18", t: "MSFT Ex-Dividend Date", type: "Dividend" },
    { d: "Jul 22", t: "TSLA Q2 Earnings Call", type: "Earnings" },
    { d: "Jul 25", t: "US Jobs Report", type: "Macro" },
  ];
  return (
    <div className="p-8">
      <Card className="p-5">
        <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Upcoming Market Events</div>
        <div className="space-y-2">
          {events.map((e, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl" style={{ background: C.bg3 }}>
              <div className="w-14 text-center shrink-0"><div className="text-xs font-bold" style={{ color: C.gold }}>{e.d}</div></div>
              <div className="flex-1 text-sm font-medium" style={{ color: C.text }}>{e.t}</div>
              <Pill tone={e.type === "Earnings" ? "gold" : e.type === "Macro" ? "info" : "neutral"}>{e.type}</Pill>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ================= SETTINGS ================= */
function SettingsPage({ dark, setDark }) {
  const [section, setSection] = useState("general");
  const sections = ["general", "appearance", "market", "notifications", "language", "privacy"];
  return (
    <div className="p-8 grid grid-cols-4 gap-6">
      <Card className="p-3 h-fit">
        {sections.map(s => (
          <button key={s} onClick={() => setSection(s)} className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium capitalize mb-1 transition-colors" style={{ background: section === s ? "rgba(212,175,55,0.12)" : "transparent", color: section === s ? C.gold : C.textSec }}>{s}</button>
        ))}
      </Card>
      <Card className="p-6 col-span-3">
        {section === "appearance" && (
          <div>
            <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Theme</div>
            <div className="flex gap-3 mb-6">
              {[["Dark", Moon], ["Light", Sun], ["System", SettingsIcon]].map(([label, Icon]) => (
                <button key={label} onClick={() => setDark(label === "Dark")} className="flex-1 flex flex-col items-center gap-2 p-5 rounded-xl border transition-colors" style={{ borderColor: (label === "Dark") === dark ? C.gold : C.border, background: (label === "Dark") === dark ? "rgba(212,175,55,0.08)" : "transparent" }}>
                  <Icon size={20} color={(label === "Dark") === dark ? C.gold : C.textSec} />
                  <span className="text-xs font-medium" style={{ color: (label === "Dark") === dark ? C.gold : C.textSec }}>{label}</span>
                </button>
              ))}
            </div>
            <div className="text-sm font-semibold mb-3" style={{ color: C.text }}>Accent Color</div>
            <div className="flex gap-3">
              {[C.gold, "#EF4444", "#EC4899", "#8B5CF6", "#22C55E", "#3B82F6"].map(c => (
                <button key={c} className="w-8 h-8 rounded-full border-2" style={{ background: c, borderColor: c === C.gold ? "#fff" : "transparent" }} />
              ))}
            </div>
          </div>
        )}
        {section === "general" && (
          <div className="space-y-5">
            {[["Two-Factor Authentication", "Add an extra layer of security"], ["Auto-refresh Prices", "Update prices in real time"], ["Compact Mode", "Show more data with less spacing"]].map(([t, d]) => (
              <div key={t} className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: C.border }}>
                <div><div className="text-sm font-medium" style={{ color: C.text }}>{t}</div><div className="text-xs" style={{ color: C.textTer }}>{d}</div></div>
                <div className="w-10 h-5.5 rounded-full p-0.5 cursor-pointer" style={{ background: "rgba(212,175,55,0.3)" }}><div className="w-4 h-4 rounded-full ml-auto" style={{ background: C.gold }} /></div>
              </div>
            ))}
          </div>
        )}
        {section === "market" && (
          <div className="space-y-4">
            <div><label className="text-xs" style={{ color: C.textTer }}>Default Market</label><select className="w-full mt-1 px-3 py-2.5 rounded-xl border text-sm outline-none" style={{ background: C.bg3, borderColor: C.border, color: C.text }}><option>United States (NASDAQ/NYSE)</option><option>Thailand (SET)</option><option>Global</option></select></div>
            <div><label className="text-xs" style={{ color: C.textTer }}>Currency</label><select className="w-full mt-1 px-3 py-2.5 rounded-xl border text-sm outline-none" style={{ background: C.bg3, borderColor: C.border, color: C.text }}><option>USD ($)</option><option>THB (฿)</option><option>EUR (€)</option></select></div>
          </div>
        )}
        {section === "notifications" && (
          <div className="space-y-5">
            {["Price alerts", "AI insight digests", "Earnings reminders", "Weekly market recap"].map(t => (
              <div key={t} className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: C.border }}>
                <span className="text-sm font-medium" style={{ color: C.text }}>{t}</span>
                <div className="w-10 h-5.5 rounded-full p-0.5" style={{ background: "rgba(212,175,55,0.3)" }}><div className="w-4 h-4 rounded-full ml-auto" style={{ background: C.gold }} /></div>
              </div>
            ))}
          </div>
        )}
        {section === "language" && (
          <div><label className="text-xs" style={{ color: C.textTer }}>Language</label><select className="w-full mt-1 px-3 py-2.5 rounded-xl border text-sm outline-none" style={{ background: C.bg3, borderColor: C.border, color: C.text }}><option>English</option><option>ไทย</option></select></div>
        )}
        {section === "privacy" && (
          <div className="space-y-3 text-sm" style={{ color: C.textSec }}>
            <p>Manage your data sharing preferences and connected accounts.</p>
            <GhostButton icon={Lock}>Change Password</GhostButton>
          </div>
        )}
      </Card>
    </div>
  );
}

/* ================= PROFILE ================= */
function ProfilePage({ setPage }) {
  return (
    <div className="p-8 grid grid-cols-3 gap-6">
      <Card className="p-6 text-center">
        <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-2xl font-bold" style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})`, color: "#0F1115" }}>P</div>
        <div className="text-lg font-semibold mt-4" style={{ color: C.text }}>Punyawat</div>
        <div className="text-xs" style={{ color: C.textTer }}>punyawat@example.com</div>
        <GhostButton className="mt-4 w-full justify-center">Edit Profile</GhostButton>
      </Card>
      <Card className="p-6 col-span-2" style={{ background: `linear-gradient(135deg, rgba(212,175,55,0.12), rgba(23,26,31,0.72))` }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs" style={{ color: C.gold }}>Subscription</div>
            <div className="text-xl font-bold mt-1" style={{ color: C.text }}>Premium Plan</div>
            <div className="text-xs mt-1" style={{ color: C.textSec }}>Renews Aug 10, 2026 · $19/month</div>
          </div>
          <Award size={32} color={C.gold} />
        </div>
        <div className="flex gap-2 mt-4">
          <GoldButton>Manage Plan</GoldButton>
          <GhostButton>Billing History</GhostButton>
        </div>
      </Card>
      <Card className="p-6 col-span-2">
        <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Account</div>
        {[["Full Name", "Punyawat Suksawat"], ["Email", "punyawat@example.com"], ["Phone", "+66 8X-XXX-XXXX"], ["Member Since", "March 2024"]].map(([l, v]) => (
          <div key={l} className="flex items-center justify-between py-2.5 border-b last:border-0 text-sm" style={{ borderColor: C.border }}><span style={{ color: C.textTer }}>{l}</span><span style={{ color: C.text }}>{v}</span></div>
        ))}
      </Card>
      <Card className="p-6">
        <div className="text-sm font-semibold mb-4" style={{ color: C.text }}>Security</div>
        <div className="space-y-2">
          <GhostButton icon={Lock} className="w-full justify-start">Change Password</GhostButton>
          <GhostButton icon={Shield} className="w-full justify-start">Two-Factor Auth</GhostButton>
        </div>
        <div className="mt-4 pt-4 border-t" style={{ borderColor: C.border }}>
          <div className="text-xs mb-2" style={{ color: C.textTer }}>Connected Accounts</div>
          <div className="flex items-center justify-between text-xs"><span style={{ color: C.text }}>Google</span><Pill tone="positive">Connected</Pill></div>
        </div>
        <button onClick={() => setPage("login")} className="flex items-center gap-2 text-xs font-medium mt-5" style={{ color: C.danger }}><LogOut size={14} /> Sign Out</button>
      </Card>
    </div>
  );
}

/* ================= LOGIN ================= */
function LoginPage({ setPage }) {
  const [showPw, setShowPw] = useState(false);
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: `radial-gradient(circle at 50% 0%, rgba(212,175,55,0.08), transparent 60%), ${C.bg}` }}>
      <Card className="p-8 w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})` }}><Sparkles size={20} color="#0F1115" /></div>
          <div className="text-lg font-semibold" style={{ color: C.text, fontFamily: "Georgia, serif" }}>StockSense AI</div>
          <div className="text-sm mt-1" style={{ color: C.textSec }}>Welcome back!</div>
        </div>
        <div className="space-y-2 mb-5">
          <GhostButton className="w-full justify-center" onClick={() => setPage("dashboard")}>Continue with Google</GhostButton>
          <GhostButton className="w-full justify-center" onClick={() => setPage("dashboard")}>Continue with Apple</GhostButton>
        </div>
        <div className="flex items-center gap-3 mb-5"><div className="flex-1 h-px" style={{ background: C.border }} /><span className="text-[11px]" style={{ color: C.textTer }}>OR</span><div className="flex-1 h-px" style={{ background: C.border }} /></div>
        <div className="space-y-3">
          <div className="relative"><Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2" color={C.textTer} /><input placeholder="you@example.com" className="w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#D4AF37]" style={{ background: C.bg3, borderColor: C.border, color: C.text }} /></div>
          <div className="relative"><Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" color={C.textTer} /><input type={showPw ? "text" : "password"} placeholder="Password" className="w-full pl-9 pr-9 py-2.5 rounded-xl border text-sm outline-none focus:border-[#D4AF37]" style={{ background: C.bg3, borderColor: C.border, color: C.text }} /><button onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2">{showPw ? <EyeOff size={14} color={C.textTer} /> : <Eye size={14} color={C.textTer} />}</button></div>
        </div>
        <div className="flex items-center justify-between mt-3 mb-5 text-xs">
          <label className="flex items-center gap-1.5" style={{ color: C.textSec }}><input type="checkbox" /> Remember me</label>
          <span style={{ color: C.gold }} className="cursor-pointer">Forgot password?</span>
        </div>
        <GoldButton className="w-full justify-center" onClick={() => setPage("dashboard")}>Login</GoldButton>
        <div className="text-center text-xs mt-5" style={{ color: C.textTer }}>Don't have an account? <span style={{ color: C.gold }} className="cursor-pointer">Sign up</span></div>
      </Card>
    </div>
  );
}

/* ================= AI ASSISTANT WIDGET ================= */
function AIAssistant({ open, setOpen, openStock, setPage }) {
  const prompts = ["Should I buy NVDA now?", "Compare MSFT vs AMZN", "Why is Tesla falling today?", "Summarize Apple's earnings", "Best long-term stocks in 2026?"];
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl z-30 transition-transform hover:scale-105" style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDark})` }}>
        <Sparkles size={22} color="#0F1115" />
      </button>
    );
  }
  return (
    <div className="fixed bottom-6 right-6 w-80 rounded-2xl border z-30 overflow-hidden" style={{ background: C.bg2, borderColor: C.border, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: C.border }}>
        <div className="flex items-center gap-2"><Sparkles size={15} color={C.gold} /><span className="text-sm font-semibold" style={{ color: C.text }}>AI Assistant</span></div>
        <button onClick={() => setOpen(false)}><X size={16} color={C.textTer} /></button>
      </div>
      <div className="p-4 space-y-2 max-h-72 overflow-y-auto">
        {prompts.map((p, i) => (
          <button key={i} onClick={() => setPage("ai")} className="w-full text-left px-3 py-2.5 rounded-xl text-xs transition-colors" style={{ background: C.bg3, color: C.textSec }}>{p}</button>
        ))}
      </div>
      <div className="p-3 border-t flex items-center gap-2" style={{ borderColor: C.border }}>
        <input placeholder="Ask anything about stocks..." className="flex-1 px-3 py-2 rounded-xl text-xs outline-none border" style={{ background: C.bg3, borderColor: C.border, color: C.text }} />
        <button className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.gold }}><Send size={13} color="#0F1115" /></button>
      </div>
    </div>
  );
}

/* ================= APP ROOT ================= */
export default function App() {
  const [page, setPageRaw] = useState("dashboard");
  const [ticker, setTicker] = useState("NVDA");
  const [collapsed, setCollapsed] = useState(false);
  const [dark, setDark] = useState(true);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [watchlist, setWatchlist] = useState(["NVDA", "MSFT", "VOO", "RKLB", "PLTR", "TSLA"]);

  const setPage = (p) => { setPageRaw(p); window?.scrollTo?.(0, 0); };
  const openStock = (t) => { setTicker(t); setPageRaw("stock"); };
  const toggleWatch = (t) => setWatchlist(w => w.includes(t) ? w.filter(x => x !== t) : [...w, t]);

  if (page === "login") return <LoginPage setPage={setPage} />;

  return (
    <div className="flex min-h-screen w-full" style={{ background: C.bg, fontFamily: "Inter, system-ui, sans-serif" }}>
      <Sidebar page={page === "stock" ? "" : page} setPage={setPage} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 min-w-0">
        <Topbar page={page} setPage={setPage} dark={dark} setDark={setDark} />
        {page === "dashboard" && <Dashboard openStock={openStock} setPage={setPage} />}
        {page === "search" && <SearchPage openStock={openStock} />}
        {page === "market" && <MarketPage openStock={openStock} />}
        {page === "stock" && <StockDetail ticker={ticker} setPage={setPage} watchlist={watchlist} toggleWatch={toggleWatch} />}
        {page === "ai" && <AIAnalysisPage ticker={ticker} setPage={setPage} />}
        {page === "news" && <NewsPage />}
        {page === "compare" && <ComparePage />}
        {page === "watchlist" && <WatchlistPage watchlist={watchlist} toggleWatch={toggleWatch} openStock={openStock} />}
        {page === "calendar" && <CalendarPage />}
        {page === "settings" && <SettingsPage dark={dark} setDark={setDark} />}
        {page === "profile" && <ProfilePage setPage={setPage} />}
      </div>
      <AIAssistant open={assistantOpen} setOpen={setAssistantOpen} openStock={openStock} setPage={setPage} />
    </div>
  );
}
