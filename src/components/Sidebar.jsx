import { Link, useLocation } from "react-router-dom";
import {
  FiGrid,
  FiHome,
  FiShoppingBag,
  FiFileText,
  FiCoffee,
  FiCalendar,
  FiTruck,
  FiBox,
  FiShoppingCart,
  FiBook,
  FiUsers,
  FiUserCheck,
  FiDollarSign,
  FiLogOut,
} from "react-icons/fi";

import "../styles/sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <FiGrid />, path: "#" },
    { name: "Restaurant Overview", icon: <FiHome />, path: "#" },

    { name: "Orders", icon: <FiShoppingBag />, path: "#" },

    { name: "Billing", icon: <FiFileText />, path: "/" },

    { name: "Kitchen Monitor", icon: <FiCoffee />, path: "/kitchen" },

    { name: "Reservations", icon: <FiCalendar />, path: "#" },

    { name: "Delivery Partners", icon: <FiTruck />, path: "#" },

    { name: "Inventory", icon: <FiBox />, path: "#" },

    { name: "Purchase Orders", icon: <FiShoppingCart />, path: "#" },

    { name: "Menu Management", icon: <FiBook />, path: "#" },

    { name: "Customers", icon: <FiUsers />, path: "#" },

    { name: "Employees", icon: <FiUserCheck />, path: "#" },

    { name: "Finance", icon: <FiDollarSign />, path: "#" },
  ];

  return (
    <div className="sidebar">

      <div className="logo">

        <div className="logo-circle">
          S
        </div>

        <div>
          <h2>Saffron ERP</h2>
          <p>Restaurant Suite</p>
        </div>

      </div>

      <div className="menu">

        {menuItems.map((item) => (

          <Link
            key={item.name}
            to={item.path}
            className={
              location.pathname === item.path
                ? "menu-item active"
                : "menu-item"
            }
          >
            <span>{item.icon}</span>

            {item.name}

          </Link>

        ))}

      </div>

      <div className="profile">

        <div className="profile-left">

          <div className="avatar">
            AR
          </div>

          <div>

            <h4>Arjun Rao</h4>

            <p>Super Admin</p>

          </div>

        </div>

        <FiLogOut />

      </div>

    </div>
  );
}

export default Sidebar;