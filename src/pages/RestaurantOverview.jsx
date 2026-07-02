import React from "react";
import { TrendingUp, Users, Clock } from "lucide-react";

export default function RestaurantOverview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 3 KPI Cards */}
      <div className="grid grid-3">
        <div className="card kpi">
          <div className="kpi-row">
            <div className="kpi-icon">
              <TrendingUp size={20} />
            </div>
            <span className="kpi-trend up">+14%</span>
          </div>
          <div className="kpi-label">Today's Revenue</div>
          <div className="kpi-value">₹1,42,800</div>
          <div className="kpi-foot">Compared to yesterday</div>
        </div>

        <div className="card kpi">
          <div className="kpi-row">
            <div className="kpi-icon" style={{ backgroundColor: 'var(--blue-soft)', color: 'var(--blue)' }}>
              <Users size={20} />
            </div>
            <span className="kpi-trend up">+3%</span>
          </div>
          <div className="kpi-label">Average Order Value</div>
          <div className="kpi-value">₹540</div>
          <div className="kpi-foot">Average across branches</div>
        </div>

        <div className="card kpi">
          <div className="kpi-row">
            <div className="kpi-icon" style={{ backgroundColor: 'var(--green-soft)', color: 'var(--green)' }}>
              <Clock size={20} />
            </div>
            <span className="kpi-trend down">-2 min</span>
          </div>
          <div className="kpi-label">Avg Table Turnaround</div>
          <div className="kpi-value">46 min</div>
          <div className="kpi-foot">Target: 45 minutes</div>
        </div>
      </div>

      {/* Main card with table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Peak Hours Occupancy</h3>
            <div className="card-sub">Average occupancy rates across Bandra Flagship</div>
          </div>
        </div>

        <table className="table" style={{ marginTop: 12 }}>
          <thead>
            <tr>
              <th>Time Slot</th>
              <th>Occupancy Rate</th>
              <th>Average Table Turnaround</th>
              <th>Popular Items</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 600 }}>12:00 PM - 2:00 PM</td>
              <td>85%</td>
              <td>45 min</td>
              <td>Butter Chicken, Garlic Naan</td>
              <td><span className="badge badge-ready">Busy</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>2:00 PM - 4:00 PM</td>
              <td>50%</td>
              <td>38 min</td>
              <td>Masala Dosa, Filter Coffee</td>
              <td><span className="badge badge-pending">Normal</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>4:00 PM - 7:00 PM</td>
              <td>35%</td>
              <td>32 min</td>
              <td>Masala Chai, Paneer Tikka</td>
              <td><span className="badge badge-pending">Slow</span></td>
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>7:00 PM - 10:00 PM</td>
              <td>95%</td>
              <td>52 min</td>
              <td>Hyderabadi Biryani, Paneer Tikka</td>
              <td><span className="badge badge-cancelled" style={{ background: '#fee2e2', color: '#dc2626' }}>Peak</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
