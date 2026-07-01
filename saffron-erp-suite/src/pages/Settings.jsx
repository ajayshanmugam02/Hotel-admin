import { useState } from 'react'

export default function Settings() {
  const [form, setForm] = useState({
    name: 'Saffron ERP',
    email: 'admin@saffron.in',
    phone: '+91 98200 00000',
    gst: '27ABCDE1234F1Z5',
    currency: 'INR',
    timezone: 'Asia/Kolkata',
    notifications: true,
    autoPrint: true,
  })
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const save = (e) => { e.preventDefault(); alert('Settings saved') }

  return (
    <div className="grid grid-2-1">
      <form className="card" onSubmit={save}>
        <div className="card-header"><div><h3 className="card-title">Business Profile</h3><div className="card-sub">Brand, contact and tax details</div></div></div>
        <div className="grid grid-2">
          <div className="form-row"><label>Business name</label><input value={form.name} onChange={e => upd('name', e.target.value)} /></div>
          <div className="form-row"><label>Email</label><input value={form.email} onChange={e => upd('email', e.target.value)} /></div>
          <div className="form-row"><label>Phone</label><input value={form.phone} onChange={e => upd('phone', e.target.value)} /></div>
          <div className="form-row"><label>GSTIN</label><input value={form.gst} onChange={e => upd('gst', e.target.value)} /></div>
          <div className="form-row"><label>Currency</label>
            <select value={form.currency} onChange={e => upd('currency', e.target.value)}><option>INR</option><option>USD</option><option>AED</option></select>
          </div>
          <div className="form-row"><label>Timezone</label>
            <select value={form.timezone} onChange={e => upd('timezone', e.target.value)}><option>Asia/Kolkata</option><option>Asia/Dubai</option><option>UTC</option></select>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
          <button type="button" className="btn">Cancel</button>
          <button type="submit" className="btn btn-primary">Save changes</button>
        </div>
      </form>
      <div className="card">
        <div className="card-header"><div><h3 className="card-title">Preferences</h3><div className="card-sub">Workflow toggles</div></div></div>
        <label style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
          <span>Push notifications</span>
          <input type="checkbox" checked={form.notifications} onChange={e => upd('notifications', e.target.checked)} />
        </label>
        <label style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
          <span>Auto-print KOT</span>
          <input type="checkbox" checked={form.autoPrint} onChange={e => upd('autoPrint', e.target.checked)} />
        </label>
        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 14 }}>Manage branches</button>
      </div>
    </div>
  )
}
