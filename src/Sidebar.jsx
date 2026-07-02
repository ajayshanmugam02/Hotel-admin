import {
  LayoutGrid,
  UtensilsCrossed,
  ClipboardList,
  CreditCard,
  Eye,
  CalendarDays,
  Truck,
  Boxes,
  ShoppingCart,
  LogOut,
} from "lucide-react";

const overview = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: UtensilsCrossed, label: "Restaurant Overview" },
];

const operations = [
  { icon: ClipboardList, label: "Orders" },
  { icon: CreditCard, label: "Billing" },
  { icon: Eye, label: "Kitchen Monitor" },
  { icon: CalendarDays, label: "Reservations" },
  { icon: Truck, label: "Delivery Partners" },
];

const catalog = [
  { icon: Boxes, label: "Inventory" },
  { icon: ShoppingCart, label: "Purchase Orders" },
];

export default function Sidebar({ active = "" }) {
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

        <div className="nav-label">OVERVIEW</div>
        <nav className="nav-section">{overview.map(renderItem)}</nav>

        <div className="nav-label">OPERATIONS</div>
        <nav className="nav-section">{operations.map(renderItem)}</nav>

        <div className="nav-label">CATALOG</div>
        <nav className="nav-section">{catalog.map(renderItem)}</nav>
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
