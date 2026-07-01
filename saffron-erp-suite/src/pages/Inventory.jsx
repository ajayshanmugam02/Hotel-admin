import { useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import { inventoryFull } from '../data/sampleData.js'

export default function Inventory() {
  const [items, setItems] = useState(inventoryFull)
  const [query, setQuery] = useState('')
  const [show, setShow] = useState(false)
  const list = items.filter(i => !query || i.name.toLowerCase().includes(query.toLowerCase()))

  const add = (it) => { setItems([{ ...it, status: it.stock < it.min ? 'Low Stock' : 'Healthy' }, ...items]); setShow(false) }

  return (
    <div className="grid" style={{ gap: 20 }}>
      <div className="card">
        <div className="card-header">
          <div><h3 className="card-title">Stock Items</h3><div className="card-sub">{items.length} SKUs tracked</div></div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="search-box" style={{ width: 240 }}><Search size={16} /><input placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)} /></div>
            <button className="btn btn-primary" onClick={() => setShow(true)}><Plus size={14} /> Add item</button>
          </div>
        </div>
        <table className="table">
          <thead><tr><th>Item</th><th>Category</th><th>Stock</th><th>Min</th><th>Supplier</th><th>Status</th></tr></thead>
          <tbody>
            {list.map(i => (
              <tr key={i.name}>
                <td style={{ fontWeight: 600 }}>{i.name}</td>
                <td style={{ color: 'var(--muted)' }}>{i.category}</td>
                <td>{i.stock} {i.unit}</td>
                <td>{i.min} {i.unit}</td>
                <td>{i.supplier}</td>
                <td><span className={`badge badge-${i.status === 'Healthy' ? 'healthy' : i.status === 'Critical' ? 'critical' : 'lowstock'}`}>{i.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {show && <AddItem onClose={() => setShow(false)} onSave={add} />}
    </div>
  )
}

function AddItem({ onClose, onSave }) {
  const [f, setF] = useState({ name: '', category: 'Pantry', stock: 0, unit: 'kg', min: 0, supplier: '' })
  const upd = (k, v) => setF(s => ({ ...s, [k]: v }))
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><h3>Add inventory item</h3><button onClick={onClose}><X size={18} /></button></div>
        <p>Track a new SKU across branches.</p>
        <div className="form-row"><label>Name</label><input value={f.name} onChange={e => upd('name', e.target.value)} /></div>
        <div className="grid grid-2">
          <div className="form-row"><label>Category</label>
            <select value={f.category} onChange={e => upd('category', e.target.value)}>
              <option>Pantry</option><option>Dairy</option><option>Meat</option><option>Grains</option><option>Produce</option>
            </select>
          </div>
          <div className="form-row"><label>Supplier</label><input value={f.supplier} onChange={e => upd('supplier', e.target.value)} /></div>
        </div>
        <div className="grid grid-3">
          <div className="form-row"><label>Stock</label><input type="number" value={f.stock} onChange={e => upd('stock', +e.target.value)} /></div>
          <div className="form-row"><label>Min</label><input type="number" value={f.min} onChange={e => upd('min', +e.target.value)} /></div>
          <div className="form-row"><label>Unit</label>
            <select value={f.unit} onChange={e => upd('unit', e.target.value)}><option>kg</option><option>L</option><option>pcs</option></select>
          </div>
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(f)}>Save</button>
        </div>
      </div>
    </div>
  )
}
