import { FiSearch, FiBell, FiChevronDown } from "react-icons/fi";
import "../styles/header.css";

function Header() {
  return (
    <div className="top-header">

      <div className="search-box">
        <FiSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search orders, items, customers..."
        />
      </div>

      <div className="header-divider"></div>

      <button className="branch-btn">
        Bandra Flagship
        <FiChevronDown size={16} />
      </button>

      <button className="notification-btn">
        <FiBell size={18} />
      </button>

      <div className="profile-circle">
        AR
      </div>

    </div>
  );
}

export default Header;