import { useState } from 'react'
import { Download, Printer, Search } from 'lucide-react'
import { billingInvoices } from '../data/sampleData.js'

export default function Billing() {
  const [query, setQuery] = useState('')
  const list = billingInvoices.filter(i => !query || i.id.toLowerCase().includes(query.toLowerCase()) || i.customer.toLowerCase().includes(query.toLowerCase()))
  const totals = list.reduce((acc, i) => { acc.total += i.total; if (i.status === 'Paid') acc.paid += i.total; else acc.due += i.total; return acc }, { total: 0, paid: 0, due: 0 })

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="grid grid-3">
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Today billed</div><div className="kpi-value">₹{totals.total.toLocaleString('en-IN')}</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Collected</div><div className="kpi-value" style={{ color: 'var(--green)' }}>₹{totals.paid.toLocaleString('en-IN')}</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Outstanding</div><div className="kpi-value" style={{ color: 'var(--accent)' }}>₹{totals.due.toLocaleString('en-IN')}</div></div>
      </div>

      <div className="card">
        <div className="card-header">
          <div><h3 className="card-title">Invoices</h3><div className="card-sub">Today's billing activity</div></div>
          <div className="search-box" style={{ width: 280 }}>
            <Search size={16} /><input placeholder="Search invoices..." value={query} onChange={e => setQuery(e.target.value)} />
          </div>
        </div>
        <table className="table">
          <thead><tr><th>Invoice</th><th>Customer</th><th>Order</th><th>Amount</th><th>GST</th><th>Total</th><th>Status</th><th>Date</th><th></th></tr></thead>
          <tbody>
            {list.map(i => (
              <tr key={i.id}>
                <td className="order-id">{i.id}</td>
                <td style={{ fontWeight: 500 }}>{i.customer}</td>
                <td>{i.orderId}</td>
                <td>₹{i.amount.toLocaleString('en-IN')}</td>
                <td>₹{i.tax}</td>
                <td style={{ fontWeight: 600 }}>₹{i.total.toLocaleString('en-IN')}</td>
                <td><span className={`badge badge-${i.status.toLowerCase()}`}>{i.status}</span></td>
                <td style={{ color: 'var(--muted)' }}>{i.date}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => window.print()} title="Print"><Printer size={14} /></button>
                    <button className="icon-btn" style={{ width: 28, height: 28 }} title="Download"><Download size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
