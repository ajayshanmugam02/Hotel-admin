import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import SettingCard from "./components/SettingCard";
import RolePermissionsMatrix from "./components/RolePermissionsMatrix";
import { SETTING_CARDS } from "./data/constants";
import { s } from "./styles/tokens";

export default function App() {
  return (
    <div style={s.app}>
      <Sidebar active="Settings" />
      <div style={s.main}>
        <Topbar />
        <div style={s.content}>
          <div style={s.cardsGrid}>
            {SETTING_CARDS.map((card) => (
              <SettingCard key={card.title} {...card} />
            ))}
          </div>
          <RolePermissionsMatrix />
        </div>
      </div>
    </div>
  );
}
