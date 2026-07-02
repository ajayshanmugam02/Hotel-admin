import { useMemo, useState } from 'react'
import { Search, Download, Plus, MoreHorizontal, X } from 'lucide-react'
import { initialOrders } from '../data/sampleData.js'

const tabs = ['All', 'New', 'Preparing', 'Ready', 'Completed', 'Cancelled']

const kpis = [
  { label: 'Total Today', value: 286 },
  { label: 'Dine In', value: 142 },
  { label: 'Take Away', value: 78 },
]

function badge(text) {
  const k = text.toLowerCase()
  return <span className={`badge badge-${k}`}>{text}</span>
}

export default function Orders() {
  const [orders, setOrders] = useState(initialOrders)
  const [tab, setTab] = useState('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [showNew, setShowNew] = useState(false)

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchesTab = tab === 'All' || o.kitchen === tab
      const q = query.toLowerCase()
      const matchesQuery = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q)
      return matchesTab && matchesQuery
    })
  }, [orders, tab, query])

  const addOrder = (form) => {
    const id = `SF-${1285 + orders.length - initialOrders.length}`
    const now = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })
    setOrders([{ id, customer: form.customer, type: form.type, branch: form.branch, items: Number(form.items) || 1, kitchen: 'New', billing: 'Pending', payment: '—', time: now, amount: Number(form.amount) || 0 }, ...orders])
    setShowNew(false)
  }

  const exportCsv = () => {
    const header = 'Order,Customer,Type,Branch,Items,Kitchen,Billing,Payment,Time,Amount\n'
    const rows = filtered.map(o => [o.id, o.customer, o.type, o.branch, o.items, o.kitchen, o.billing, o.payment, o.time, o.amount].join(',')).join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'orders.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="grid grid-3">

        {kpis.map(k => (
          <div key={k.label} className="card kpi">
            <div style={{ color: 'var(--muted)', fontSize: 12 }}>{k.label}</div>
            <div className="kpi-value">{k.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
          <div className="search-box" style={{ flex: 1, minWidth: 240 }}>
            <Search size={16} />
            <input placeholder="Search by order #, customer..." value={query} onChange={e => setQuery(e.target.value)} />
          </div>
        </div>


        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div className="chip-row">
            {tabs.map(t => (
              <button key={t} className={`chip ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn" onClick={exportCsv}><Download size={14} /> Export</button>
            <button className="btn btn-primary" onClick={() => setShowNew(true)}><Plus size={14} /> New order</button>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Order #</th><th>Type</th>
              <th>Items</th><th>Kitchen</th><th>Billing</th><th>Time</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id}>
                <td className="order-id">{o.id}</td>
                <td>{o.type}</td>
                <td>{o.items}</td>
                <td>{badge(o.kitchen)}</td>
                <td>{badge(o.billing)}</td>
                <td style={{ color: 'var(--muted)' }}>{o.time}</td>
                <td><button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => alert(`Order ${o.id} · ₹${o.amount}`)}><MoreHorizontal size={14} /></button></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--muted)' }}>No orders match this filter.</td></tr>
            )}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
          <div style={{ color: 'var(--muted)', fontSize: 13 }}>Showing 1–{filtered.length} of 286 orders</div>
          <div className="pagination">
            <button onClick={() => setPage(p => Math.max(1, p - 1))}>‹</button>
            {[1, 2, 3].map(n => (
              <button key={n} className={page === n ? 'active' : ''} onClick={() => setPage(n)}>{n}</button>
            ))}
            <button>…</button><button>36</button>
            <button onClick={() => setPage(p => p + 1)}>›</button>
          </div>
        </div>
      </div>

      {showNew && <NewOrderModal onClose={() => setShowNew(false)} onSave={addOrder} />}
    </div>
  )
}

function NewOrderModal({ onClose, onSave }) {
  const [form, setForm] = useState({ customer: '', type: 'Dine In', branch: 'Bandra', items: 1, amount: '' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>New Order</h3>
          <button onClick={onClose}><X size={18} /></button>
        </div>
        <p>Create a new order across any branch.</p>
        <div className="form-row"><label>Customer</label><input value={form.customer} onChange={e => upd('customer', e.target.value)} placeholder="Walk-in" /></div>
        <div className="grid grid-2">
          <div className="form-row"><label>Type</label>
            <select value={form.type} onChange={e => upd('type', e.target.value)}>
              <option>Dine In</option><option>Take Away</option><option>Delivery</option>
            </select>
          </div>
          <div className="form-row"><label>Branch</label>
            <select value={form.branch} onChange={e => upd('branch', e.target.value)}>
              <option>Bandra</option><option>Andheri</option><option>Powai</option><option>Lower Parel</option><option>Juhu</option>
            </select>
          </div>
        </div>
        <div className="grid grid-2">
          <div className="form-row"><label>Items</label><input type="number" value={form.items} onChange={e => upd('items', e.target.value)} /></div>
          <div className="form-row"><label>Amount (₹)</label><input type="number" value={form.amount} onChange={e => upd('amount', e.target.value)} /></div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave({ ...form, customer: form.customer || 'Walk-in' })}>Create order</button>
        </div>
      </div>
    </div>
  )
}
