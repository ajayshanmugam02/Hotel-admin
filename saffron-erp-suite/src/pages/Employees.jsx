import { useState } from 'react'
import { Search, Plus, X } from 'lucide-react'
import { employees as seed } from '../data/sampleData.js'

const statusColor = { Active: '#16a34a', 'On Leave': '#ca8a04', Inactive: '#6b7280' }

export default function Employees() {
  const [list, setList] = useState(seed)
  const [q, setQ] = useState('')
  const [show, setShow] = useState(false)

  const filtered = list.filter(e =>
    !q || e.name.toLowerCase().includes(q.toLowerCase()) || e.phone.includes(q) || e.role.toLowerCase().includes(q.toLowerCase())
  )

  const addEmployee = (form) => {
    setList([{ ...form, id: `EMP-${1000 + list.length + 1}` }, ...list])
    setShow(false)
  }

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="grid grid-4">
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Total employees</div><div className="kpi-value">{list.length}</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>On shift now</div><div className="kpi-value">{list.filter(e => e.status === 'Active').length}</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>On leave</div><div className="kpi-value">{list.filter(e => e.status === 'On Leave').length}</div></div>
        <div className="card kpi"><div style={{ color: 'var(--muted)', fontSize: 12 }}>Avg tenure</div><div className="kpi-value">2.4 yrs</div></div>
      </div>
      <div className="card">
        <div className="card-header">
          <div><h3 className="card-title">Employees</h3><div className="card-sub">Roles, branches and current status</div></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="search-box" style={{ width: 260 }}><Search size={16} /><input placeholder="Search name, role, phone..." value={q} onChange={e => setQ(e.target.value)} /></div>
            <button className="btn btn-primary" onClick={() => setShow(true)}><Plus size={14} /> Add employee</button>
          </div>
        </div>
        <table className="table">
          <thead><tr><th>Employee</th><th>Role</th><th>Branch</th><th>Phone</th><th>Salary</th><th>Joined</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map(e => (
              <tr key={e.id}>
                <td style={{ fontWeight: 600 }}>{e.name}</td>
                <td>{e.role}</td>
                <td>{e.branch}</td>
                <td style={{ color: 'var(--muted)' }}>{e.phone}</td>
                <td>₹{e.salary.toLocaleString('en-IN')}</td>
                <td style={{ color: 'var(--muted)' }}>{e.joined}</td>
                <td><span className="badge" style={{ background: statusColor[e.status] + '20', color: statusColor[e.status] }}>{e.status}</span></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--muted)' }}>No employees match this search.</td></tr>}
          </tbody>
        </table>
      </div>
      {show && <AddEmployeeModal onClose={() => setShow(false)} onSave={addEmployee} />}
    </div>
  )
}

function AddEmployeeModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: '', role: 'Server', branch: 'Bandra', phone: '', salary: 25000, joined: '30 Jun 2026', status: 'Active' })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h3>Add Employee</h3>
          <button onClick={onClose}><X size={18} /></button>
        </div>
        <p>Onboard a new team member to any branch.</p>
        <div className="form-row"><label>Name</label><input value={form.name} onChange={e => upd('name', e.target.value)} placeholder="Full name" /></div>
        <div className="grid grid-2">
          <div className="form-row"><label>Role</label>
            <select value={form.role} onChange={e => upd('role', e.target.value)}>
              <option>Server</option><option>Chef</option><option>Sous Chef</option><option>Manager</option><option>Cashier</option><option>Cleaner</option>
            </select>
          </div>
          <div className="form-row"><label>Branch</label>
            <select value={form.branch} onChange={e => upd('branch', e.target.value)}>
              <option>Bandra</option><option>Andheri</option><option>Powai</option><option>Lower Parel</option><option>Juhu</option>
            </select>
          </div>
        </div>
        <div className="grid grid-2">
          <div className="form-row"><label>Phone</label><input value={form.phone} onChange={e => upd('phone', e.target.value)} placeholder="+91 ..." /></div>
          <div className="form-row"><label>Salary (₹)</label><input type="number" value={form.salary} onChange={e => upd('salary', Number(e.target.value))} /></div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)}>Save employee</button>
        </div>
      </div>
    </div>
  )
}
