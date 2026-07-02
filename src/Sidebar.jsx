import {
  ShoppingCart,
  BookOpen,
  Users,
  UserCircle2,
  Wallet,
  BarChart2,
  Star,
  Store,
  LogOut,
} from "lucide-react";

const navMain = [
  { icon: ShoppingCart, label: "Purchase Orders" },
  { icon: BookOpen, label: "Menu Management" },
];

const navPeople = [
  { icon: Users, label: "Customers" },
  { icon: UserCircle2, label: "Employees" },
];

const navInsights = [
  { icon: Wallet, label: "Finance" },
  { icon: BarChart2, label: "Reports & Analytics" },
  { icon: Star, label: "Reviews" },
  { icon: Store, label: "Branches" },
];

export default function Sidebar({ active = "Finance" }) {
  const renderItem = ({ icon: Icon, label }) => (
    <div className={`nav-item ${active === label ? "active" : ""}`} key={label}>
      <Icon size={18} />
      <span>{label}</span>
    </div>
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-scroll">
        <div className="brand">
          <div className="brand-logo">S</div>
          <div>
            <div className="brand-name">Saffron ERP</div>
            <div className="brand-sub">Restaurant Suite</div>
          </div>
        </div>

        <nav className="nav-section">{navMain.map(renderItem)}</nav>

        <div className="nav-label">PEOPLE</div>
        <nav className="nav-section">{navPeople.map(renderItem)}</nav>

        <div className="nav-label">INSIGHTS</div>
        <nav className="nav-section">{navInsights.map(renderItem)}</nav>

        <div className="nav-label">SYSTEM</div>
      </div>

      <div className="sidebar-footer">
        <div className="avatar small">AR</div>
        <div className="footer-text">
          <div className="footer-name">Arjun Rao</div>
          <div className="footer-role">Super Admin</div>
        </div>
        <LogOut size={16} className="logout-icon" />
      </div>
    </aside>
  );
}
