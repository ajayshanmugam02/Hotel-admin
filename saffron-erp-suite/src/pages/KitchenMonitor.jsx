import { useState } from 'react'
import { Clock, ChefHat, CheckCircle2 } from 'lucide-react'

const initial = [
  { id: 'SF-1284', table: 'Table 12', items: ['Butter Chicken', 'Garlic Naan x2', 'Jeera Rice'], status: 'New', elapsed: 2 },
  { id: 'SF-1283', table: 'Delivery', items: ['Paneer Tikka', 'Hyderabadi Biryani'], status: 'Preparing', elapsed: 8 },
  { id: 'SF-1281', table: 'Table 5', items: ['Masala Dosa x3'], status: 'Preparing', elapsed: 11 },
  { id: 'SF-1280', table: 'Delivery', items: ['Butter Chicken', 'Naan x4', 'Gulab Jamun'], status: 'New', elapsed: 1 },
  { id: 'SF-1278', table: 'Table 9', items: ['Biryani x2', 'Raita'], status: 'Ready', elapsed: 18 },
]

const colors = { New: 'var(--accent)', Preparing: 'var(--yellow)', Ready: 'var(--green)' }

export default function KitchenMonitor() {
  const [tickets, setTickets] = useState(initial)
  const advance = (id) => setTickets(ts => ts.map(t => {
    if (t.id !== id) return t
    const next = t.status === 'New' ? 'Preparing' : t.status === 'Preparing' ? 'Ready' : 'Completed'
    return { ...t, status: next }
  }).filter(t => t.status !== 'Completed'))

  const columns = ['New', 'Preparing', 'Ready']

  return (
    <div className="grid grid-3">
      {columns.map(col => (
        <div key={col} className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title" style={{ color: colors[col] }}>{col}</h3>
              <div className="card-sub">{tickets.filter(t => t.status === col).length} tickets</div>
            </div>
            {col === 'New' && <ChefHat size={18} color="var(--accent)" />}
            {col === 'Preparing' && <Clock size={18} color="var(--yellow)" />}
            {col === 'Ready' && <CheckCircle2 size={18} color="var(--green)" />}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tickets.filter(t => t.status === col).map(t => (
              <div key={t.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="order-id">{t.id}</span>
                  <span style={{ fontSize: 11, color: 'var(--muted)' }}>{t.elapsed} min</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{t.table}</div>
                <ul style={{ margin: '10px 0', paddingLeft: 18, fontSize: 13 }}>
                  {t.items.map(i => <li key={i}>{i}</li>)}
                </ul>
                <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => advance(t.id)}>
                  Mark {t.status === 'New' ? 'Preparing' : t.status === 'Preparing' ? 'Ready' : 'Done'}
                </button>
              </div>
            ))}
            {tickets.filter(t => t.status === col).length === 0 && (
              <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 12, padding: 20 }}>No tickets</div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
