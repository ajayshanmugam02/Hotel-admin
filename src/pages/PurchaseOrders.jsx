import React, { useState } from "react";
import { Plus, Search, FileText } from "lucide-react";

export default function PurchaseOrders() {
  const [q, setQ] = useState("");
  const list = [
    { id: "PO-2026-0045", supplier: "Kanna Grains", date: "28 Jun 2026", items: 4, amount: 18400, status: "Pending" },
    { id: "PO-2026-0044", supplier: "Licious", date: "27 Jun 2026", items: 2, amount: 24600, status: "Delivered" },
    { id: "PO-2026-0043", supplier: "Amul Dairy", date: "27 Jun 2026", items: 12, amount: 12000, status: "In Transit" },
    { id: "PO-2026-0042", supplier: "Fortune Oils", date: "26 Jun 2026", items: 3, amount: 14800, status: "Delivered" },
    { id: "PO-2026-0041", supplier: "Kissan", date: "26 Jun 2026", items: 5, amount: 9200, status: "Pending" },
  ];

  const filtered = list.filter(po => 
    !q || po.supplier.toLowerCase().includes(q.toLowerCase()) || po.id.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 3 KPI Cards */}
      <div className="grid grid-3">
        <div className="card kpi">
          <div className="kpi-label">Total Ordered MTD</div>
          <div className="kpi-value">₹1,82,400</div>
          <div className="kpi-foot">Average PO: ₹15,200</div>
        </div>

        <div className="card kpi">
          <div className="kpi-label">Pending Deliveries</div>
          <div className="kpi-value">3 POs</div>
          <div className="kpi-foot">Expected within 48 hours</div>
        </div>

        <div className="card kpi">
          <div className="kpi-label">Suppliers Paid MTD</div>
          <div className="kpi-value">₹1,24,000</div>
          <div className="kpi-foot">Outstanding: ₹58,400</div>
        </div>
      </div>

      {/* Main card with PO table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Purchase Orders</h3>
            <div className="card-sub">Procurement from Saffron verified suppliers</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="search-box" style={{ width: 260 }}>
              <Search size={16} />
              <input 
                placeholder="Search supplier, PO ID..." 
                value={q} 
                onChange={e => setQ(e.target.value)} 
              />
            </div>
            <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Plus size={14} /> New Purchase Order
            </button>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>PO ID</th>
              <th>Supplier</th>
              <th>Order Date</th>
              <th>Ingredients Count</th>
              <th>Total Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((po) => (
              <tr key={po.id}>
                <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{po.id}</td>
                <td style={{ fontWeight: 500 }}>{po.supplier}</td>
                <td>{po.date}</td>
                <td>{po.items} items</td>
                <td>₹{po.amount.toLocaleString('en-IN')}</td>
                <td>
                  <span className={`badge badge-${
                    po.status === 'Delivered' ? 'ready' : po.status === 'In Transit' ? 'pending' : 'new'
                  }`}>
                    {po.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No POs match this search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
