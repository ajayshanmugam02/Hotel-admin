import { useState } from "react";
import Icon from "./Icon";
import { s, C } from "../styles/tokens";

function SettingCard({ icon, title, desc }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        ...s.card,
        boxShadow: hovered ? "0 4px 18px rgba(232,98,10,0.10)" : "none",
        transform: hovered ? "translateY(-1px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={s.cardIcon}>
        <Icon path={icon} size={20} />
      </div>
      <div style={s.cardTitle}>{title}</div>
      <div style={s.cardDesc}>{desc}</div>
    </div>
  );
}

export default SettingCard;
