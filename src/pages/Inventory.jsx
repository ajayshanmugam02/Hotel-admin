import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  ChevronDown,
  Tag,
  Activity,
  Truck as SupplierIcon,
  Package,
  AlertTriangle,
  XCircle,
  X,
} from "lucide-react";

// ---------- theme (kept identical to the original screen) ----------
const C = {
  pageBg: "#FAF5EF",
  sidebarBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  border: "#F0E2D2",
  textDark: "#2B2118",
  textMuted: "#9C8C7C",
  textFaint: "#B9ACA0",
  primary: "#EE6C2E",
  primaryLight: "#FDEDE2",
  tableHeadBg: "#FBEFE6",
  low: { text: "#C77900", bg: "#FEF3DC", bar: "#F5A623" },
  critical: { text: "#D14343", bg: "#FCE4E4", bar: "#E54848" },
  healthy: { text: "#2E9E5B", bg: "#E3F6EA", bar: "#34C470" },
};

const statusStyle = (status) =>
  status === "Low" ? C.low : status === "Critical" ? C.critical : C.healthy;

// ---------- inventory data ----------
const INVENTORY = [
  { id: 1, name: "Basmati Rice", category: "Grains", unit: "kg", available: 8, minimum: 25, supplier: "Kanna Grains", cost: "₹120/kg", status: "Low" },
  { id: 2, name: "Paneer", category: "Dairy", unit: "kg", available: 3, minimum: 25, supplier: "Amul Diary", cost: "₹340/kg", status: "Critical" },
  { id: 3, name: "Chicken Breast", category: "Meat", unit: "kg", available: 28, minimum: 10, supplier: "Licious", cost: "₹420/kg", status: "Healthy" },
  { id: 4, name: "Tomato Puree", category: "Sauces", unit: "L", available: 5, minimum: 15, supplier: "Kissan", cost: "₹85/L", status: "Low" },
  { id: 5, name: "Cooking Oil", category: "Oils", unit: "L", available: 12, minimum: 40, supplier: "Fortune", cost: "₹160/L", status: "Critical" },
  { id: 6, name: "Gram Masala", category: "Spices", unit: "kg", available: 4.5, minimum: 2, supplier: "Catch", cost: "₹680/kg", status: "Healthy" },
  { id: 7, name: "Wheat Flour", category: "Grains", unit: "kg", available: 18, minimum: 20, supplier: "Kanna Grains", cost: "₹45/kg", status: "Low" },
  { id: 8, name: "Toned Milk", category: "Dairy", unit: "L", available: 32, minimum: 15, supplier: "Amul Diary", cost: "₹54/L", status: "Healthy" },
  { id: 9, name: "Mutton", category: "Meat", unit: "kg", available: 6, minimum: 8, supplier: "Licious", cost: "₹650/kg", status: "Critical" },
  { id: 10, name: "Soy Sauce", category: "Sauces", unit: "L", available: 9, minimum: 10, supplier: "Kissan", cost: "₹120/L", status: "Low" },
  { id: 11, name: "Sunflower Oil", category: "Oils", unit: "L", available: 38, minimum: 30, supplier: "Fortune", cost: "₹140/L", status: "Healthy" },
  { id: 12, name: "Red Chilli Powder", category: "Spices", unit: "kg", available: 1.2, minimum: 3, supplier: "Catch", cost: "₹320/kg", status: "Critical" },
];

const CATEGORY_OPTIONS = [...new Set(INVENTORY.map((i) => i.category))];
const SUPPLIER_OPTIONS = [...new Set(INVENTORY.map((i) => i.supplier))];
const STATUS_OPTIONS = ["Low", "Critical", "Healthy"];

// ---------- small reusable filter dropdown ----------
function FilterDropdown({ label, icon: Icon, options, selected, onToggle, onClear, open, onOpen }) {
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (open && wrapRef.current && !wrapRef.current.contains(e.target)) {
        onOpen(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onOpen]);

  const hasActive = selected.length > 0;

  return (
    <div ref={wrapRef} className="relative">
      <button
        onClick={() => onOpen(open ? null : label)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors"
        style={{
          border: `1px solid ${hasActive ? C.primary : C.border}`,
          color: hasActive ? C.primary : C.textDark,
          backgroundColor: hasActive ? C.primaryLight : "#FFFFFF",
        }}
      >
        <Icon size={15} />
        {label}
        {hasActive && (
          <span
            className="text-xs rounded-full px-1.5 leading-5 font-semibold"
            style={{ backgroundColor: C.primary, color: "#fff" }}
          >
            {selected.length}
          </span>
        )}
        <ChevronDown size={14} />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-52 rounded-xl shadow-lg z-30 p-2"
          style={{ backgroundColor: "#fff", border: `1px solid ${C.border}` }}
        >
          {options.map((opt) => {
            const checked = selected.includes(opt);
            return (
              <label
                key={opt}
                className="flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer text-sm"
                style={{ color: C.textDark }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.pageBg)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(opt)}
                  style={{ accentColor: C.primary }}
                />
                {opt}
              </label>
            );
          })}
          {hasActive && (
            <button
              onClick={onClear}
              className="w-full text-left text-xs font-medium mt-1 px-2 py-1.5 rounded-lg"
              style={{ color: C.critical.text }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = C.critical.bg)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
            >
              Clear {label.toLowerCase()}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- stat card ----------
function StatCard({ icon: Icon, label, value, color, bg }) {
  return (
    <div
      className="flex-1 rounded-2xl p-4 flex items-center gap-3"
      style={{ backgroundColor: C.cardBg, border: `1px solid ${C.border}` }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: bg, color }}
      >
        <Icon size={18} />
      </div>
      <div>
        <div className="text-xs" style={{ color: C.textMuted }}>
          {label}
        </div>
        <div className="text-xl font-semibold" style={{ color: C.textDark }}>
          {value}
        </div>
      </div>
    </div>
  );
}

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleValue = (arr, setArr, value) =>
    setArr(arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]);

  const filtered = INVENTORY.filter((item) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.supplier.toLowerCase().includes(q);
    const matchesCategory = categories.length === 0 || categories.includes(item.category);
    const matchesStatus = statuses.length === 0 || statuses.includes(item.status);
    const matchesSupplier = suppliers.length === 0 || suppliers.includes(item.supplier);
    return matchesSearch && matchesCategory && matchesStatus && matchesSupplier;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Package} label="Total Ingredients" value="248" color={C.primary} bg={C.primaryLight} />
        <StatCard icon={AlertTriangle} label="Low Stock" value="12" color={C.low.text} bg={C.low.bg} />
        <StatCard icon={XCircle} label="Out of Stock" value="3" color={C.critical.text} bg={C.critical.bg} />
        <StatCard icon={Package} label="Stock Value" value="₹8,42,650" color={C.healthy.text} bg={C.healthy.bg} />
      </div>

      {/* search + filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div
          className="flex items-center gap-2 flex-1 min-w-[220px] rounded-full px-4 py-2.5"
          style={{ border: `1px solid ${C.border}`, backgroundColor: "#fff" }}
        >
          <Search size={15} style={{ color: C.textMuted }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ingredient, categories, suppliers..."
            className="flex-1 text-sm outline-none bg-transparent"
            style={{ color: C.textDark }}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{ color: C.textMuted }}>
              <X size={14} />
            </button>
          )}
        </div>

        <FilterDropdown
          label="Category"
          icon={Tag}
          options={CATEGORY_OPTIONS}
          selected={categories}
          onToggle={(v) => toggleValue(categories, setCategories, v)}
          onClear={() => setCategories([])}
          open={openDropdown === "Category"}
          onOpen={setOpenDropdown}
        />
        <FilterDropdown
          label="Status"
          icon={Activity}
          options={STATUS_OPTIONS}
          selected={statuses}
          onToggle={(v) => toggleValue(statuses, setStatuses, v)}
          onClear={() => setStatuses([])}
          open={openDropdown === "Status"}
          onOpen={setOpenDropdown}
        />
        <FilterDropdown
          label="Supplier"
          icon={SupplierIcon}
          options={SUPPLIER_OPTIONS}
          selected={suppliers}
          onToggle={(v) => toggleValue(suppliers, setSuppliers, v)}
          onClear={() => setSuppliers([])}
          open={openDropdown === "Supplier"}
          onOpen={setOpenDropdown}
        />
      </div>

      <div className="text-xs px-1" style={{ color: C.textMuted }}>
        Showing {filtered.length} of {INVENTORY.length} ingredients
      </div>

      {/* table */}
      <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${C.border}`, backgroundColor: "#fff" }}>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ backgroundColor: C.tableHeadBg }}>
              {["INGREDIENT", "CATEGORY", "UNIT", "AVAILABLE", "MINIMUM", "SUPPLIER", "COST", "STATUS"].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 font-semibold text-[11px] tracking-wide"
                  style={{ color: C.textMuted }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-10 text-sm" style={{ color: C.textMuted }}>
                  No ingredients match your filters.
                </td>
              </tr>
            )}
            {filtered.map((item, idx) => {
              const s = statusStyle(item.status);
              return (
                <tr
                  key={item.id}
                  style={{ borderTop: idx === 0 ? "none" : `1px solid ${C.border}` }}
                >
                  <td className="px-4 py-3 font-medium" style={{ color: C.textDark }}>
                    {item.name}
                  </td>
                  <td className="px-4 py-3" style={{ color: C.textMuted }}>
                    {item.category}
                  </td>
                  <td className="px-4 py-3" style={{ color: C.textMuted }}>
                    {item.unit}
                  </td>
                  <td className="px-4 py-3 font-medium" style={{ color: C.textDark }}>
                    {item.available} {item.unit}
                  </td>
                  <td className="px-4 py-3" style={{ color: C.textMuted }}>
                    {item.minimum} {item.unit}
                  </td>
                  <td className="px-4 py-3" style={{ color: C.textDark }}>
                    {item.supplier}
                  </td>
                  <td className="px-4 py-3" style={{ color: C.textDark }}>
                    {item.cost}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-semibold"
                      style={{ color: s.text, backgroundColor: s.bg }}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
