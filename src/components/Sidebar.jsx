import Icon from "./Icon";
import { NAV, ICONS } from "../data/constants";
import { s } from "../styles/tokens";

function Sidebar({ active }) {
  return (
    <div style={s.sidebar}>
      <div style={s.sidebarHeader}>
        <div style={s.logoWrap}>
          <div style={s.logoCircle}>S</div>
          <div>
            <div style={s.logoText}>Saffron ERP</div>
            <div style={s.logoSub}>Restaurant Suite</div>
          </div>
        </div>
      </div>

      {NAV.map(({ section, items }) => (
        <div key={section} style={s.navSection}>
          <div style={s.navLabel}>{section}</div>
          {items.map(({ label, icon }) => (
            <div key={label} style={s.navItem(label === active)}>
              <Icon path={icon} size={16} />
              {label}
            </div>
          ))}
        </div>
      ))}

      <div style={s.sidebarFooter}>
        <div style={s.userRow}>
          <div style={s.userAvatar}>AR</div>
          <span style={s.userName}>Arjun Rao</span>
          <Icon path={ICONS.logout} size={16} />
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
