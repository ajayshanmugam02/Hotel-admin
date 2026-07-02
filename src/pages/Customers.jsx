import React, { useState } from "react";
import { Plus, Search, Mail, Gift } from "lucide-react";

export default function Customers() {
  const [q, setQ] = useState("");
  const list = [
    { name: "Priya Mehta", phone: "+91 98201 12345", visits: 32, spent: 48600, lastVisit: "2 hrs ago", tier: "Gold" },
    { name: "Sneha Iyer", phone: "+91 90040 50901", visits: 41, spent: 61240, lastVisit: "5 hrs ago", tier: "Gold" },
    { name: "Rohan Singh", phone: "+91 99302 88817", visits: 18, spent: 22400, lastVisit: "Yesterday", tier: "Silver" },
    { name: "Aditya R.", phone: "+91 98765 43210", visits: 9, spent: 11800, lastVisit: "Today", tier: "Bronze" },
    { name: "Megha K.", phone: "+91 91234 56780", visits: 24, spent: 36900, lastVisit: "Today", tier: "Silver" },
    { name: "Karan V.", phone: "+91 90909 80808", visits: 14, spent: 21200, lastVisit: "3 hrs ago", tier: "Silver" },
  ];

  const filtered = list.filter(c => 
    !q || c.name.toLowerCase().includes(q.toLowerCase()) || c.phone.includes(q)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 4 KPI Cards */}
      <div className="grid grid-4">
        <div className="card kpi">
          <div style={{ color: 'var(--muted)', fontSize: 11 }}>Total Customers</div>
          <div className="kpi-value">1,424</div>
          <div className="kpi-foot">+8% this month</div>
        </div>

        <div className="card kpi">
          <div style={{ color: 'var(--muted)', fontSize: 11 }}>Loyalty Members</div>
          <div className="kpi-value">896</div>
          <div className="kpi-foot">63% opt-in rate</div>
        </div>

        <div className="card kpi">
          <div style={{ color: 'var(--muted)', fontSize: 11 }}>Gold Tier Members</div>
          <div className="kpi-value">124</div>
          <div className="kpi-foot">Spent &gt; ₹30,000</div>
        </div>

        <div className="card kpi">
          <div style={{ color: 'var(--muted)', fontSize: 11 }}>Avg Customer Rating</div>
          <div className="kpi-value">4.6★</div>
          <div className="kpi-foot">From 342 reviews</div>
        </div>
      </div>

      {/* Main card with customer table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Customer Directory</h3>
            <div className="card-sub">Loyalty tier, frequency and total spent</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="search-box" style={{ width: 260 }}>
              <Search size={16} />
              <input 
                placeholder="Search name, phone..." 
                value={q} 
                onChange={e => setQ(e.target.value)} 
              />
            </div>
            <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Gift size={14} /> Send Promotion
            </button>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Phone</th>
              <th>Total Visits</th>
              <th>Total Spent</th>
              <th>Last Visit</th>
              <th>Loyalty Tier</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td style={{ color: 'var(--muted)' }}>{c.phone}</td>
                <td>{c.visits} times</td>
                <td style={{ fontWeight: 500 }}>₹{c.spent.toLocaleString('en-IN')}</td>
                <td style={{ color: 'var(--muted)' }}>{c.lastVisit}</td>
                <td>
                  <span className={`badge ${
                    c.tier === 'Gold' ? 'badge-ready' : c.tier === 'Silver' ? 'badge-new' : 'badge-pending'
                  }`}>
                    {c.tier} Tier
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No customers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
