import { Download } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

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
      <div style={{ fontWeight: 700, marginBottom: 6, color: '#333' }}>{label}</div>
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

export default function Finance() {
  const handleExport = () => {
    const headers = ["Month", "Revenue", "Expenses", "Profit"];
    const rows = monthlyData.map((d) => [
      d.month,
      d.revenue,
      d.expenses,
      d.profit,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "finance-report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid" style={{ gap: 20 }}>
      {/* KPIs */}
      <div className="grid grid-5">
        {kpis.map((k) => (
          <div className="card kpi" key={k.label}>
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>{k.label}</div>
            <div 
              className="kpi-value" 
              style={{ color: k.color === 'orange' ? 'var(--accent)' : 'inherit' }}
            >
              {k.value}
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Profit Panel */}
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 className="card-title">Monthly Profit</h3>
            <div className="card-sub">Revenue vs Expenses · 12 months</div>
          </div>
          <button className="btn btn-primary" onClick={handleExport} style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Download size={14} /> Export
          </button>
        </div>

        <ResponsiveContainer width="100%" height={360}>
          <BarChart data={monthlyData} barGap={4} margin={{ top: 20, right: 0, left: -10, bottom: 0 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f1e6d4" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8a7a68", fontSize: 12 }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#8a7a68", fontSize: 12 }}
              tickFormatter={(v) => `₹${v / 100000}L`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#fdf6ec" }} />
            <Bar dataKey="revenue" fill="#e8743b" radius={[4, 4, 0, 0]} barSize={12} />
            <Bar dataKey="expenses" fill="#3ea8e0" radius={[4, 4, 0, 0]} barSize={12} />
            <Bar dataKey="profit" fill="#3fb87f" radius={[4, 4, 0, 0]} barSize={12} />
          </BarChart>
        </ResponsiveContainer>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 16, fontSize: 13, fontWeight: 500 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: "#e8743b" }} /> Revenue
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: "#3ea8e0" }} /> Expenses
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: "#3fb87f" }} /> Profit
          </span>
        </div>
      </div>
    </div>
  )
}
