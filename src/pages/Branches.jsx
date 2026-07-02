import React from "react";
import { MapPin, Phone, Users, ShieldAlert } from "lucide-react";

export default function Branches() {
  const branchesList = [
    { name: "Bandra Flagship", manager: "Rohan Malhotra", staff: 28, revenue: 162400, phone: "+91 22 2640 1234", status: "Healthy", address: "Linking Road, Bandra West, Mumbai" },
    { name: "Powai Lakeside", manager: "Rahul Desai", staff: 24, revenue: 146250, phone: "+91 22 2570 5678", status: "Healthy", address: "Hiranandani Gardens, Powai, Mumbai" },
    { name: "Andheri West", manager: "Neha Kulkarni", staff: 22, revenue: 98720, phone: "+91 22 2630 9012", status: "Low Stock", address: "Lokhandwala Complex, Andheri West, Mumbai" },
    { name: "Lower Parel", manager: "Aarti Patil", staff: 21, revenue: 112560, phone: "+91 22 2490 3456", status: "Healthy", address: "Senapati Bapat Marg, Lower Parel, Mumbai" },
    { name: "Juhu Beach", manager: "Suresh Pawar", staff: 18, revenue: 74820, phone: "+91 22 2610 7890", status: "Critical", address: "Juhu Tara Road, Juhu, Mumbai" }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Grid of branch cards */}
      <div className="grid grid-3">
        {branchesList.map((b) => (
          <div className="card" key={b.name} style={{ display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <h4 style={{ fontWeight: 700, fontSize: 16, margin: 0 }}>{b.name}</h4>
                <span className={`badge badge-${
                  b.status === 'Healthy' ? 'ready' : b.status === 'Critical' ? 'cancelled' : 'pending'
                }`}>
                  {b.status}
                </span>
              </div>
              
              <div style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <MapPin size={12} /> {b.address}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <Phone size={12} /> {b.phone}
              </div>

              <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>MTD Revenue</div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>₹{b.revenue.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>Staff Size</div>
                  <div style={{ fontSize: 15, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Users size={12} style={{ color: 'var(--accent)' }} /> {b.staff} Staff
                  </div>
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, marginTop: 4, display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: 'var(--muted)' }}>Manager: <strong>{b.manager}</strong></span>
              <span style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>Manage Outlet →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
