import Icon from "./Icon";
import { ICONS } from "../data/constants";
import { s } from "../styles/tokens";

function Topbar() {
  return (
    <div style={s.topbar}>
      <div style={{ flex: "0 0 auto" }}>
        <div style={s.pageTitle}>Settings</div>
        <div style={s.pageSubtitle}>Configure your Saffron workspace</div>
      </div>

      <div style={s.searchBar}>
        <Icon path={ICONS.search} size={14} />
        <span>Search orders, items, customers…</span>
      </div>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={s.branchPill}>
          <Icon path={ICONS.building} size={14} />
          Bandra Flagship
          <Icon path={ICONS.chevronDown} size={13} />
        </div>
        <div style={s.bellBtn}>
          <Icon path={ICONS.bell} size={16} />
          <div style={s.badgeDot} />
        </div>
        <div style={s.avatarBtn}>AR</div>
      </div>
    </div>
  );
}

export default Topbar;
