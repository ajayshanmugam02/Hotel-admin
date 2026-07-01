import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { financeMonthly } from '../data/sampleData.js'

export default function Finance() {
  const totalRev = financeMonthly.reduce((s, m) => s + m.revenue, 0)
  const totalExp = financeMonthly.reduce((s, m) => s + m.expense, 0)
  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="grid grid-3">
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Revenue (YTD)</div><div className="kpi-value">₹{(totalRev / 100000).toFixed(1)}L</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Expenses (YTD)</div><div className="kpi-value" style={{ color: 'var(--red)' }}>₹{(totalExp / 100000).toFixed(1)}L</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Net Profit</div><div className="kpi-value" style={{ color: 'var(--green)' }}>₹{((totalRev - totalExp) / 100000).toFixed(1)}L</div></div>
      </div>
      <div className="card">
        <div className="card-header"><div><h3 className="card-title">Revenue vs Expenses</h3><div className="card-sub">Monthly · current year</div></div></div>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={financeMonthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1e6d4" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#8a7a68' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 12, fill: '#8a7a68' }} axisLine={false} tickLine={false} />
            <Tooltip formatter={v => `₹${v.toLocaleString('en-IN')}`} />
            <Legend />
            <Bar dataKey="revenue" fill="#f97316" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" fill="#fbbf77" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
