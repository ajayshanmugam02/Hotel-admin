import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { revenueSeries, orderMix, branchPerformance } from '../data/sampleData.js'

export default function Reports() {
  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="grid grid-2">
        <div className="card">
          <div className="card-header"><div><h3 className="card-title">Daily Revenue Trend</h3><div className="card-sub">Last 30 days</div></div></div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={revenueSeries}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1e6d4" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#8a7a68' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `₹${Math.round(v / 1000)}k`} tick={{ fontSize: 11, fill: '#8a7a68' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-header"><div><h3 className="card-title">Channel Mix</h3><div className="card-sub">Order channels today</div></div></div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={orderMix} dataKey="value" nameKey="name" outerRadius={90} label>
                {orderMix.map(o => <Cell key={o.name} fill={o.color} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div><h3 className="card-title">Branch Leaderboard</h3><div className="card-sub">Performance comparison</div></div></div>
        <table className="table">
          <thead><tr><th>#</th><th>Branch</th><th>Revenue</th><th>Orders</th><th>Rating</th><th>Status</th></tr></thead>
          <tbody>
            {[...branchPerformance].sort((a, b) => b.revenue - a.revenue).map((b, i) => (
              <tr key={b.branch}>
                <td>{i + 1}</td>
                <td style={{ fontWeight: 600 }}>{b.branch}</td>
                <td>₹{b.revenue.toLocaleString('en-IN')}</td>
                <td>{b.orders}</td>
                <td>★ {b.rating}</td>
                <td><span className={`badge badge-${b.status === 'Healthy' ? 'healthy' : b.status === 'Critical' ? 'critical' : 'lowstock'}`}>{b.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
