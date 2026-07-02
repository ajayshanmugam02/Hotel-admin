// ── SVG icon paths ────────────────────────────────────────────────────────────
export const ICONS = {
  dashboard: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  restaurant: "M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3 M10 1v3 M14 1v3",
  orders: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2 M9 5a2 2 0 002 2h2a2 2 0 002-2 M9 5a2 2 0 012-2h2a2 2 0 012 2",
  billing: "M3 10h18 M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  kitchen: "M12 2a10 10 0 100 20A10 10 0 0012 2z M12 6v6l4 2",
  reservations: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  delivery: "M1 3h15v13H1z M16 8h4l3 3v5h-7V8z M5.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5z M18.5 21a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  inventory: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  purchase: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
  menu: "M4 6h16M4 10h16M4 14h16M4 18h16",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  bell: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-9.33-5.001 M13 17a1 1 0 11-2 0",
  building: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  chevronDown: "M19 9l-7 7-7-7",
  cardRestaurant: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  gst: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  printer: "M6 9V2h12v7 M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2 M6 14h12v8H6z",
  chef: "M12 2a5 5 0 015 5v1h1a3 3 0 010 6h-1v6H8v-6H7a3 3 0 010-6h1V7a5 5 0 015-5z",
  creditCard: "M1 4h22v16H1z M1 10h22",
  notif: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  plug: "M7 2v11m10-11v11M4 13a8 8 0 0016 0H4zm8 7v2m0 0h-2m2 0h2",
  payment: "M1 4h22v16H1z M1 10h22",
  backup: "M12 2a10 10 0 100 20 M8 12l4-4 4 4 M12 8v8",
  theme: "M12 2a10 10 0 100 20A10 10 0 0012 2z M12 8a4 4 0 100 8 4 4 0 000-8z",
  auditLog: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 12h6M9 16h4",
};

// ── Navigation structure ──────────────────────────────────────────────────────
export const NAV = [
  {
    section: "OVERVIEW",
    items: [
      { label: "Dashboard", icon: ICONS.dashboard },
      { label: "Restaurant Overview", icon: ICONS.restaurant },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      { label: "Orders", icon: ICONS.orders },
      { label: "Billing", icon: ICONS.billing },
      { label: "Kitchen Monitor", icon: ICONS.kitchen },
      { label: "Reservations", icon: ICONS.reservations },
      { label: "Delivery Partners", icon: ICONS.delivery },
    ],
  },
  {
    section: "CATALOG",
    items: [
      { label: "Inventory", icon: ICONS.inventory },
      { label: "Purchase Orders", icon: ICONS.purchase },
      { label: "Menu Management", icon: ICONS.menu },
    ],
  },
];

// ── Settings cards ─────────────────────────────────────────────────────────────
export const SETTING_CARDS = [
  { icon: ICONS.cardRestaurant, title: "Restaurant Details", desc: "Brand, address, hours" },
  { icon: ICONS.gst, title: "GST Settings", desc: "Tax slabs & HSN codes" },
  { icon: ICONS.shield, title: "Roles & Permissions", desc: "Access matrix" },
  { icon: ICONS.printer, title: "Printers", desc: "Kitchen & billing printers" },
  { icon: ICONS.chef, title: "Kitchen Settings", desc: "Stations, prep targets" },
  { icon: ICONS.creditCard, title: "Billing", desc: "Discounts, charges, rounding" },
  { icon: ICONS.notif, title: "Notifications", desc: "Email, SMS, WhatsApp" },
  { icon: ICONS.plug, title: "Integrations", desc: "POS, accounting, delivery" },
  { icon: ICONS.payment, title: "Payment Gateway", desc: "Razorpay, Stripe, Paytm" },
  { icon: ICONS.backup, title: "Backup", desc: "Automated nightly" },
  { icon: ICONS.theme, title: "Theme & Language", desc: "Branding & locale" },
  { icon: ICONS.auditLog, title: "Audit Logs", desc: "Every admin action" },
];

// ── Permissions & roles ───────────────────────────────────────────────────────
export const PERMISSIONS = [
  "VIEW ORDERS",
  "CREATE ORDERS",
  "REFUND",
  "EDIT MENU",
  "MANAGE INVENTORY",
  "MANAGE EMPLOYEES",
  "VIEW FINANCE",
  "SETTINGS",
];

export const ROLES_DEFAULT = [
  { name: "Super Admin", perms: [true, true, true, true, true, true, true, true] },
  { name: "Admin",       perms: [true, true, true, true, true, true, true, false] },
  { name: "Manager",     perms: [true, true, true, false, true, true, true, false] },
  { name: "Billing",     perms: [true, true, false, false, false, false, false, false] },
  { name: "Kitchen",     perms: [true, false, false, false, false, false, false, false] },
  { name: "Inventory",   perms: [true, false, false, false, true, false, false, false] },
  { name: "Delivery",    perms: [true, false, false, false, false, false, false, false] },
];
