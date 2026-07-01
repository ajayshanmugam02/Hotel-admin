import { useState } from 'react'
import {
  IndianRupee, ShoppingBag, ChefHat, Users, Wallet, AlertTriangle,
  TrendingUp, TrendingDown, Flame, Clock, DollarSign, Download, Plus, AlertCircle, MoreHorizontal,
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { revenueSeries, orderMix, lowInventory, menuItems } from '../data/sampleData.js'

const kpis = [
  { label: "Today's Revenue", value: '₹48,250', sub: 'vs ₹43,080 yesterday', trend: '+12%', up: true, icon: IndianRupee },
  { label: 'Orders Today', value: '286', sub: '142 dine-in · 78 take-away', trend: '+8%', up: true, icon: ShoppingBag },
  { label: 'Active Kitchen', value: '18', sub: 'Avg prep 14 min', trend: '-3', up: false, icon: ChefHat },
  { label: 'Customers Served', value: '231', sub: '42 new today', trend: '+15%', up: true, icon: Users },
  { label: 'Avg Order Value', value: '₹385', sub: 'GST inclusive', trend: '+4%', up: true, icon: Wallet },
  { label: 'Inventory Alerts', value: '12', sub: 'Low stock items', trend: '-2', up: false, icon: AlertTriangle },
]

const liveKitchen = [
  { icon: Flame, value: '7', label: 'New Orders', tag: 'orange' },
  { icon: ChefHat, value: '11', label: 'Preparing', tag: 'yellow' },
  { icon: Clock, value: '5', label: 'Ready', tag: 'green' },
  { icon: DollarSign, value: '263', label: 'Completed Today', tag: 'green' },
]

export default function Dashboard() {
  const [range, setRange] = useState('Today')
  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="grid grid-6">
        {kpis.map(k => (
          <div key={k.label} className="card kpi">
            <div className="kpi-row">
              <div className="kpi-icon"><k.icon size={18} /></div>
              <span className={`kpi-trend ${k.up ? 'up' : 'down'}`}>
                {k.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {k.trend}
              </span>
            </div>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-value">{k.value}</div>
            <div className="kpi-foot">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-2-1">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Revenue</h3>
              <div className="card-sub">Last 30 days · all branches</div>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div className="tabs">
                {['Today', 'Week', 'Month', 'Year'].map(t => (
                  <button key={t} className={`tab ${range === t ? 'active' : ''}`} onClick={() => setRange(t)}>{t}</button>
                ))}
              </div>
              <button className="btn"><Download size={14} /> Export</button>
            </div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>₹14,82,560</div>
          <div style={{ color: 'var(--green)', fontSize: 12, fontWeight: 600, marginBottom: 12 }}>▲ 18.4% vs previous period</div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={revenueSeries} margin={{ top: 8, left: 0, right: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1e6d4" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#8a7a68' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `₹${Math.round(v / 1000)}k`} tick={{ fontSize: 11, fill: '#8a7a68' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={v => `₹${v.toLocaleString('en-IN')}`} />
              <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={2} fill="url(#rev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Order Mix</h3>
              <div className="card-sub">Today by channel</div>
            </div>
            <button className="icon-btn" style={{ width: 32, height: 32 }}><MoreHorizontal size={16} /></button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={orderMix} dataKey="value" innerRadius={56} outerRadius={86} paddingAngle={3}>
                {orderMix.map(e => <Cell key={e.name} fill={e.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-2" style={{ gap: 10, marginTop: 8 }}>
            {orderMix.map(o => (
              <div key={o.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: 50, background: o.color }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{o.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{o.value} orders</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Live Kitchen Status</h3>
            <div className="card-sub">Real-time across all stations</div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>
            Avg prep <b style={{ color: 'var(--text)' }}>14 min</b> &nbsp; Efficiency <b style={{ color: 'var(--green)' }}>92%</b>
          </div>
        </div>
        <div className="grid grid-4">
          {liveKitchen.map(k => (
            <div key={k.label} className="card live-card">
              <span className={`live-tag ${k.tag === 'green' ? 'green' : k.tag === 'yellow' ? 'yellow' : ''}`}>Live</span>
              <div className="kpi-icon"><k.icon size={18} /></div>
              <div className="kpi-value" style={{ marginTop: 18 }}>{k.value}</div>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 4 }}>{k.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-2-1">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Popular Menu Items</h3>
              <div className="card-sub">Top performers · today</div>
            </div>
            <button className="btn"><Plus size={14} /> Add item</button>
          </div>
          <table className="table">
            <thead>
              <tr><th>Item</th><th>Category</th><th>Orders</th><th>Revenue</th><th>Profit</th><th>Stock</th></tr>
            </thead>
            <tbody>
              {menuItems.map(m => (
                <tr key={m.name}>
                  <td style={{ fontWeight: 600 }}>{m.name}</td>
                  <td style={{ color: 'var(--muted)' }}>{m.category}</td>
                  <td>{m.orders}</td>
                  <td>₹{m.revenue.toLocaleString('en-IN')}</td>
                  <td style={{ color: 'var(--green)', fontWeight: 600 }}>₹{m.profit.toLocaleString('en-IN')}</td>
                  <td><span className={`badge badge-${m.stock.toLowerCase()}`}>{m.stock}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Low Inventory</h3>
              <div className="card-sub">Reorder needed</div>
            </div>
          </div>
          {lowInventory.map(i => (
            <div key={i.name} className="reorder-row">
              <div className="reorder-icon"><AlertCircle size={18} /></div>
              <div className="reorder-meta">
                <div className="reorder-name">{i.name}</div>
                <div className="reorder-sub">{i.qty} / min {i.min} · {i.supplier}</div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => alert(`Reorder placed for ${i.name}`)}>Reorder</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
