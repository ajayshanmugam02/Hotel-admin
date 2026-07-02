import {
  Search,
  Bell,
  ChevronDown,
  Store,
  Download,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Sidebar from "./Sidebar";
import "./App.css";

const monthlyData = [
  { month: "Jan", revenue: 380000, expenses: 260000, profit: 120000 },
  { month: "Feb", revenue: 490000, expenses: 215000, profit: 175000 },
  { month: "Mar", revenue: 460000, expenses: 280000, profit: 230000 },
  { month: "Apr", revenue: 425000, expenses: 245000, profit: 270000 },
  { month: "May", revenue: 330000, expenses: 215000, profit: 90000 },
  { month: "Jun", revenue: 350000, expenses: 245000, profit: 105000 },
  { month: "Jul", revenue: 400000, expenses: 320000, profit: 145000 },
  { month: "Aug", revenue: 470000, expenses: 270000, profit: 90000 },
  { month: "Sep", revenue: 555148.66, expenses: 262179.999, profit: 292968.661 },
  { month: "Oct", revenue: 470000, expenses: 210000, profit: 260000 },
  { month: "Nov", revenue: 425000, expenses: 245000, profit: 270000 },
  { month: "Dec", revenue: 415000, expenses: 250000, profit: 145000 },
];

const kpis = [
  { label: "Revenue (MTD)", value: "₹42.8L", color: "" },
  { label: "Expenses", value: "₹24.6L", color: "" },
  { label: "Net Profit", value: "₹18.2L", color: "orange" },
  { label: "GST Payable", value: "₹3.2L", color: "" },
  { label: "Cash Flow", value: "+₹9.4L", color: "" },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  const get = (key) => payload.find((p) => p.dataKey === key)?.value ?? 0;
  const fmt = (n) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: "14px 18px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        fontSize: 14,
        minWidth: 170,
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
      <div style={{ color: "#e8743b", fontWeight: 600 }}>
        Revenue : {fmt(get("revenue"))}
      </div>
      <div style={{ color: "#3ea8e0", fontWeight: 600 }}>
        Expenses : {fmt(get("expenses"))}
      </div>
      <div style={{ color: "#3fb87f", fontWeight: 600 }}>
        Profit : {fmt(get("profit"))}
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h1>Finance</h1>
        <p>Revenue, expenses, cash flow and GST</p>
      </div>

      <div className="search-box">
        <Search size={16} />
        <input placeholder="Search orders, items, customers..." />
      </div>

      <div className="header-right">
        <div className="branch-pill">
          <Store size={16} />
          Bandra Flagship
          <ChevronDown size={14} />
        </div>
        <div className="icon-btn">
          <Bell size={18} />
          <span className="dot" />
        </div>
        <div className="avatar">AR</div>
      </div>
    </header>
  );
}

function KpiRow() {
  return (
    <div className="kpi-row">
      {kpis.map((k) => (
        <div className="kpi-card" key={k.label}>
          <div className="kpi-label">{k.label}</div>
          <div className={`kpi-value ${k.color}`}>{k.value}</div>
        </div>
      ))}
    </div>
  );
}

function MonthlyProfitPanel() {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">Monthly Profit</div>
          <div className="panel-subtitle">Revenue vs Expenses · 12 months</div>
        </div>
        <button className="export-btn">
          <Download size={15} />
          Export
        </button>
      </div>

      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={monthlyData} barGap={4} margin={{ top: 20, right: 0, left: -10, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#eee2cd" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8a7d6e", fontSize: 13 }} />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#8a7d6e", fontSize: 13 }}
            tickFormatter={(v) => `₹${v / 100000}L`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#e9e1d2" }} />
          <Bar dataKey="revenue" fill="#e8743b" radius={[3, 3, 0, 0]} barSize={14} />
          <Bar dataKey="expenses" fill="#3ea8e0" radius={[3, 3, 0, 0]} barSize={14} />
          <Bar dataKey="profit" fill="#3fb87f" radius={[3, 3, 0, 0]} barSize={14} />
        </BarChart>
      </ResponsiveContainer>

      <div className="legend-row">
        <span><span className="dot" style={{ background: "#e8743b" }} />Revenue</span>
        <span><span className="dot" style={{ background: "#3ea8e0" }} />Expenses</span>
        <span><span className="dot" style={{ background: "#3fb87f" }} />Profit</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <Sidebar active="Finance" />
      <div className="main">
        <Header />
        <div className="content">
          <KpiRow />
          <MonthlyProfitPanel />
        </div>
      </div>
    </div>
  );
}
