import { useState } from 'react'
import { Plus, X, Trash2 } from 'lucide-react'

const seed = [
  { name: 'Butter Chicken', category: 'Mains', price: 320, available: true },
  { name: 'Paneer Tikka', category: 'Starters', price: 240, available: true },
  { name: 'Hyderabadi Biryani', category: 'Rice', price: 350, available: true },
  { name: 'Garlic Naan', category: 'Breads', price: 70, available: true },
  { name: 'Masala Dosa', category: 'South Indian', price: 170, available: true },
  { name: 'Gulab Jamun', category: 'Dessert', price: 100, available: false },
]

export default function MenuManagement() {
  const [items, setItems] = useState(seed)
  const [show, setShow] = useState(false)
  const toggle = (i) => setItems(arr => arr.map((it, idx) => idx === i ? { ...it, available: !it.available } : it))
  const remove = (i) => setItems(arr => arr.filter((_, idx) => idx !== i))
  const add = (it) => { setItems([{ ...it, available: true, price: +it.price }, ...items]); setShow(false) }

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="card">
        <div className="card-header">
          <div><h3 className="card-title">Menu Items</h3><div className="card-sub">{items.length} items · {items.filter(i => i.available).length} active</div></div>
          <button className="btn btn-primary" onClick={() => setShow(true)}><Plus size={14} /> Add item</button>
        </div>
        <table className="table">
          <thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Available</th><th></th></tr></thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={it.name + i}>
                <td style={{ fontWeight: 600 }}>{it.name}</td>
                <td style={{ color: 'var(--muted)' }}>{it.category}</td>
                <td>₹{it.price}</td>
                <td>
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input type="checkbox" checked={it.available} onChange={() => toggle(i)} />
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>{it.available ? 'On menu' : 'Hidden'}</span>
                  </label>
                </td>
                <td><button className="icon-btn" style={{ width: 28, height: 28 }} onClick={() => remove(i)}><Trash2 size={14} color="var(--red)" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {show && <AddMenu onClose={() => setShow(false)} onSave={add} />}
    </div>
  )
}

function AddMenu({ onClose, onSave }) {
  const [f, setF] = useState({ name: '', category: 'Mains', price: '' })
  const upd = (k, v) => setF(s => ({ ...s, [k]: v }))
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><h3>Add menu item</h3><button onClick={onClose}><X size={18} /></button></div>
        <div className="form-row"><label>Name</label><input value={f.name} onChange={e => upd('name', e.target.value)} /></div>
        <div className="grid grid-2">
          <div className="form-row"><label>Category</label>
            <select value={f.category} onChange={e => upd('category', e.target.value)}>
              <option>Mains</option><option>Starters</option><option>Rice</option><option>Breads</option><option>South Indian</option><option>Dessert</option><option>Beverages</option>
            </select>
          </div>
          <div className="form-row"><label>Price (₹)</label><input type="number" value={f.price} onChange={e => upd('price', e.target.value)} /></div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(f)}>Add</button>
        </div>
      </div>
    </div>
  )
}
