import React, { useState } from "react";
import { Plus, Search, Calendar, Users, CheckCircle } from "lucide-react";

export default function Reservations() {
  const [q, setQ] = useState("");
  const list = [
    { table: "T-03", name: "Rohan Malhotra", time: "07:30 PM", guests: 4, phone: "+91 98201 22334", status: "Confirmed" },
    { table: "T-05", name: "Sneha Sen", time: "08:00 PM", guests: 2, phone: "+91 98202 44556", status: "Confirmed" },
    { table: "T-09", name: "Vikram Roy", time: "08:30 PM", guests: 6, phone: "+91 98203 66778", status: "Seated" },
    { table: "T-01", name: "Priya Nair", time: "07:00 PM", guests: 2, phone: "+91 98204 88990", status: "Completed" },
    { table: "T-08", name: "Amit Kumar", time: "09:00 PM", guests: 5, phone: "+91 98205 00112", status: "Confirmed" },
  ];

  const filtered = list.filter(r => 
    !q || r.name.toLowerCase().includes(q.toLowerCase()) || r.table.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 3 KPI Cards */}
      <div className="grid grid-3">
        <div className="card kpi">
          <div className="kpi-row">
            <div className="kpi-icon" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
              <Calendar size={20} />
            </div>
          </div>
          <div className="kpi-label">Today's Bookings</div>
          <div className="kpi-value">24</div>
          <div className="kpi-foot">Across all branches</div>
        </div>

        <div className="card kpi">
          <div className="kpi-row">
            <div className="kpi-icon" style={{ backgroundColor: 'var(--green-soft)', color: 'var(--green)' }}>
              <Users size={20} />
            </div>
          </div>
          <div className="kpi-label">Total Expected Guests</div>
          <div className="kpi-value">88</div>
          <div className="kpi-foot">Average group: 3.6 guests</div>
        </div>

        <div className="card kpi">
          <div className="kpi-row">
            <div className="kpi-icon" style={{ backgroundColor: 'var(--blue-soft)', color: 'var(--blue)' }}>
              <CheckCircle size={20} />
            </div>
          </div>
          <div className="kpi-label">Available Tables</div>
          <div className="kpi-value">6 / 15</div>
          <div className="kpi-foot">Bandra Flagship tonight</div>
        </div>
      </div>

      {/* Main Reservation Card */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Bookings List</h3>
            <div className="card-sub">Today's active reservations</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div className="search-box" style={{ width: 260 }}>
              <Search size={16} />
              <input 
                placeholder="Search name, table..." 
                value={q} 
                onChange={e => setQ(e.target.value)} 
              />
            </div>
            <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Plus size={14} /> New Booking
            </button>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Table</th>
              <th>Guest Name</th>
              <th>Time Slot</th>
              <th>Number of Guests</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{r.table}</td>
                <td style={{ fontWeight: 500 }}>{r.name}</td>
                <td>{r.time}</td>
                <td>{r.guests} Guests</td>
                <td style={{ color: 'var(--muted)' }}>{r.phone}</td>
                <td>
                  <span className={`badge badge-${
                    r.status === 'Seated' ? 'ready' : r.status === 'Completed' ? 'completed' : 'new'
                  }`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No reservations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
