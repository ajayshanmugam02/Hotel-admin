import { Search, Bell, ChevronDown, Store, ChefHat, CreditCard, Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import "./App.css";

const kpis = [
  { icon: ChefHat, label: "Kitchen Staff", value: 32 },
  { icon: CreditCard, label: "Billing Staff", value: 14 },
];

const employees = [
  { name: "Chef Vikram Sethi", role: "Head Chef", shift: "Morning", attendance: "Present", performance: 96, status: "Active" },
  { name: "Suresh Pillai", role: "Sous Chef", shift: "Evening", attendance: "Present", performance: 91, status: "Active" },
  { name: "Sneha Kulkarni", role: "Billing Staff", shift: "Morning", attendance: "Present", performance: 88, status: "Active" },
  { name: "Ravi Deshmukh", role: "Inventory Mgr", shift: "Full", attendance: "On Leave", performance: 84, status: "Leave" },
  { name: "Anil Kumar", role: "Line Cook", shift: "Evening", attendance: "Present", performance: 82, status: "Active" },
];

function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h1>Employees</h1>
        <p>Roles, shifts, attendance &amp; performance</p>
      </div>

      <div className="search-box">
        <Search size={16} />
        <input placeholder="Search orders, items, customers..." />
      </div>

      <div className="header-right">
        <div className="branch-pill">
          <Store size={16} />
          Bandra Flagship
          <ChevronDown size={14} />
        </div>
        <div className="icon-btn">
          <Bell size={18} />
          <span className="dot" />
        </div>
        <div className="avatar">AR</div>
      </div>
    </header>
  );
}

function KpiRow() {
  return (
    <div className="kpi-row">
      {kpis.map((k) => (
        <div className="kpi-card" key={k.label}>
          <div className="kpi-icon">
            <k.icon size={20} />
          </div>
          <div className="kpi-label">{k.label}</div>
          <div className="kpi-value">{k.value}</div>
        </div>
      ))}
    </div>
  );
}

function statusClass(status) {
  if (status === "Active") return "status-active";
  if (status === "Leave") return "status-leave";
  return "status-absent";
}

function barColor(performance) {
  if (performance >= 90) return "#3fb87f";
  if (performance >= 80) return "#e8a93f";
  return "#e0445c";
}

function EmployeesTable() {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <div className="panel-title">All Employees</div>
          <div className="panel-subtitle">70 active across 5 branches</div>
        </div>
        <div className="panel-actions">
          <button className="pill-btn">Role</button>
          <button className="add-btn">
            <Plus size={16} />
            Add employee
          </button>
        </div>
      </div>

      <table className="emp-table">
        <thead>
          <tr>
            <th>NAME</th>
            <th>ROLE</th>
            <th>SHIFT</th>
            <th>ATTENDANCE</th>
            <th>PERFORMANCE</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.name}>
              <td className="emp-name">{e.name}</td>
              <td>{e.role}</td>
              <td>{e.shift}</td>
              <td>{e.attendance}</td>
              <td>
                <div className="perf-cell">
                  <div className="perf-bar">
                    <div
                      className="perf-fill"
                      style={{ width: `${e.performance}%`, background: barColor(e.performance) }}
                    />
                  </div>
                  {e.performance}%
                </div>
              </td>
              <td>
                <span className={`status-badge ${statusClass(e.status)}`}>{e.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <Sidebar active="" />
      <div className="main">
        <Header />
        <div className="content">
          <KpiRow />
          <EmployeesTable />
        </div>
      </div>
    </div>
  );
}
