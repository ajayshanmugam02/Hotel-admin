import React, { useState } from "react";
import { Link2, ShieldAlert } from "lucide-react";

export default function DeliveryPartners() {
  const [integrations, setIntegrations] = useState([
    { name: "Zomato Integration", status: "Active", orders: 42, revenue: 14280, active: true },
    { name: "Swiggy Integration", status: "Active", orders: 38, revenue: 12140, active: true },
    { name: "Dunzo Delivery", status: "Inactive", orders: 0, revenue: 0, active: false }
  ]);

  const togglePartner = (idx) => {
    setIntegrations(prev => prev.map((item, i) => 
      i === idx ? { ...item, active: !item.active, status: !item.active ? "Active" : "Inactive" } : item
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 3 Integration Cards */}
      <div className="grid grid-3">
        {integrations.map((partner, idx) => (
          <div className="card" key={partner.name}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{partner.name}</div>
                {/* Custom Toggle Switch */}
                <button
                  onClick={() => togglePartner(idx)}
                  className="w-10 h-6 rounded-full relative shrink-0 transition-colors"
                  style={{ backgroundColor: partner.active ? 'var(--accent)' : '#e2d8cc', border: 'none', cursor: 'pointer' }}
                >
                  <span
                    className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform"
                    style={{ transform: partner.active ? 'translateX(16px)' : 'translateX(0)' }}
                  />
                </button>
              </div>
              <div style={{ color: 'var(--muted)', fontSize: 13 }}>
                Status: <span style={{ fontWeight: 600, color: partner.active ? 'var(--green)' : 'var(--red)' }}>{partner.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Orders Today</div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{partner.orders}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>Revenue</div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>₹{partner.revenue.toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main card with recent delivery orders */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Recent Delivery Orders</h3>
            <div className="card-sub">Real-time status check for external delivery dispatch</div>
          </div>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
            <Link2 size={14} /> Map API Credentials
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Partner</th>
              <th>Dispatch Time</th>
              <th>Delivery Agent</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--accent)' }}>SFD-9810</td>
              <td>Zomato</td>
              <td>12:38 PM (4 min ago)</td>
              <td>Rahul S. (+91 99201 11222)</td>
              <td>₹820</td>
              <td><span className="badge badge-ready">Out for Delivery</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--accent)' }}>SFD-9809</td>
              <td>Swiggy</td>
              <td>12:24 PM (18 min ago)</td>
              <td>Arpit G. (+91 99202 33445)</td>
              <td>₹1,450</td>
              <td><span className="badge badge-completed">Delivered</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--accent)' }}>SFD-9808</td>
              <td>Zomato</td>
              <td>12:12 PM (30 min ago)</td>
              <td>Suresh K. (+91 99203 55667)</td>
              <td>₹540</td>
              <td><span className="badge badge-completed">Delivered</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--accent)' }}>SFD-9807</td>
              <td>Swiggy</td>
              <td>11:58 AM (44 min ago)</td>
              <td>Vikram D. (+91 99204 77889)</td>
              <td>₹980</td>
              <td><span className="badge badge-cancelled" style={{ background: '#fee2e2', color: '#dc2626' }}>Failed</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
