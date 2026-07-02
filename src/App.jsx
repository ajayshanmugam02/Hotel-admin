import { Search, Bell, ChevronDown, Store, FileSpreadsheet, Table2, FileText, Download } from "lucide-react";
import Sidebar from "./Sidebar";
import "./App.css";

const reports = [
  {
    icon: "📈",
    iconBg: "#e7eefc",
    title: "Sales Report",
    subtitle: "Channel & branch breakdown",
  },
  {
    icon: "📦",
    iconBg: "#fdebd9",
    title: "Inventory Report",
    subtitle: "Stock movement & wastage",
  },
  {
    icon: "📄",
    iconBg: "#eceef2",
    title: "GST Report",
    subtitle: "GSTR-1, GSTR-3B ready",
  },
  {
    icon: "👨‍🍳",
    iconBg: "#fdecec",
    title: "Kitchen Performance",
    subtitle: "Prep times, station load",
  },
  {
    icon: "👥",
    iconBg: "#ece7f8",
    title: "Employee Performance",
    subtitle: "Attendance & efficiency",
  },
  {
    icon: "💡",
    iconBg: "#fdf6d9",
    title: "Customer Insights",
    subtitle: "Cohorts, retention, LTV",
  },
];

function Header() {
  return (
    <header className="header">
      <div className="header-title">
        <h1>Reports &amp; Analytics</h1>
        <p>Download detailed reports across the business</p>
      </div>

      <div className="search-box">
        <Search size={16} />
        <input placeholder="Search orders, items, customers" />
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

function ReportCard({ report }) {
  return (
    <div className="report-card">
      <div className="report-icon" style={{ background: report.iconBg }}>
        {report.icon}
      </div>
      <div className="report-title">{report.title}</div>
      <div className="report-subtitle">{report.subtitle}</div>
      <div className="report-actions">
        <button className="format-btn">
          <FileSpreadsheet size={15} />
          Excel
        </button>
        <button className="format-btn">
          <Table2 size={15} />
          CSV
        </button>
        <button className="format-btn">
          <FileText size={15} />
          PDF
        </button>
        <button className="download-btn">
          <Download size={16} />
        </button>
      </div>
    </div>
  );
}

function ReportsGrid() {
  return (
    <div className="reports-grid">
      {reports.map((r) => (
        <ReportCard report={r} key={r.title} />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <Sidebar active="Reports & Analytics" />
      <div className="main">
        <Header />
        <div className="content">
          <ReportsGrid />
        </div>
      </div>
    </div>
  );
}
