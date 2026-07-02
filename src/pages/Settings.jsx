import SettingCard from "../components/SettingCard.jsx";
import RolePermissionsMatrix from "../components/RolePermissionsMatrix.jsx";
import { SETTING_CARDS } from "../data/constants.js";
import { s } from "../styles/tokens.js";

export default function Settings() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={s.cardsGrid}>
        {SETTING_CARDS.map((card) => (
          <SettingCard key={card.title} {...card} />
        ))}
      </div>
      <RolePermissionsMatrix />
    </div>
  );
}
