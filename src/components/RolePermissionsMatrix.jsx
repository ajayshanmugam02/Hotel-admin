import { useState } from "react";
import CheckCircle from "./CheckCircle";
import { PERMISSIONS, ROLES_DEFAULT } from "../data/constants";
import { s, C } from "../styles/tokens";

function RolePermissionsMatrix() {
  const [roles, setRoles] = useState(
    ROLES_DEFAULT.map((r) => ({ ...r, perms: [...r.perms] }))
  );

  const toggle = (ri, pi) => {
    setRoles((prev) =>
      prev.map((r, i) =>
        i === ri
          ? { ...r, perms: r.perms.map((p, j) => (j === pi ? !p : p)) }
          : r
      )
    );
  };

  const reset = () =>
    setRoles(ROLES_DEFAULT.map((r) => ({ ...r, perms: [...r.perms] })));

  return (
    <div style={s.tableWrap}>
      <div style={s.tableHeader}>
        <div>
          <div style={s.tableTitle}>Role Permissions Matrix</div>
          <div style={s.tableSubtitle}>Toggle access per role</div>
        </div>
        <div style={s.tableActions}>
          <button style={s.btnSecondary} onClick={reset}>
            Reset to defaults
          </button>
          <button style={s.btnPrimary}>Save changes</button>
        </div>
      </div>

      <table style={s.table}>
        <thead>
          <tr>
            <th style={s.thRole}>ROLE</th>
            {PERMISSIONS.map((p) => (
              <th key={p} style={s.th}>
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {roles.map((role, ri) => (
            <tr
              key={role.name}
              style={{ ...s.tr, background: ri % 2 === 0 ? "#fff" : C.rowHover }}
            >
              <td style={s.tdRole}>{role.name}</td>
              {role.perms.map((checked, pi) => (
                <td key={pi} style={s.td}>
                  <CheckCircle checked={checked} onClick={() => toggle(ri, pi)} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div style={s.localeBar}>
        <span>🌐 English (India)</span>
        <span style={s.localeDot}>·</span>
        <span>Currency ₹ INR</span>
        <span style={s.localeDot}>·</span>
        <span>Timezone Asia/Kolkata</span>
      </div>
    </div>
  );
}

export default RolePermissionsMatrix;
