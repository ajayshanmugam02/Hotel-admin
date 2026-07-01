import React, { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Check,
  Search,
  Bell,
  MapPin,
  LayoutDashboard,
  Store,
  ShoppingCart,
  Receipt,
  ChefHat,
  CalendarCheck,
  Truck,
  Boxes,
  ClipboardList,
  UtensilsCrossed,
  Users,
  UserCog,
  Wallet,
  BarChart3,
  Star,
  Building2,
  Settings,
  Image as ImageIcon,
} from "lucide-react";

// ---------- theme (same palette as the rest of Saffron ERP) ----------
const C = {
  pageBg: "#FAF5EF",
  cardBg: "#FFFFFF",
  border: "#F0E2D2",
  textDark: "#2B2118",
  textMuted: "#9C8C7C",
  textFaint: "#B9ACA0",
  primary: "#EE6C2E",
  primaryLight: "#FDEDE2",
  critical: { text: "#D14343", bg: "#FCE4E4" },
  off: "#E2D8CC",
};

const CATEGORIES = ["Starter", "Mains", "Rice & Biryani", "Breads", "South Indian", "Dessert", "Beverages"];

// dot colors per category, matching the screenshot's little colored dots
const DOT_COLOR = {
  Starter: "#2E9E5B",
  Mains: "#2E9E5B",
  "Rice & Biryani": "#D14343",
  Breads: "#2E9E5B",
  "South Indian": "#D14343",
  Dessert: "#C77900",
  Beverages: "#C77900",
};

const GRADIENT = {
  Starter: ["#F6A35C", "#EE6C2E"],
  Mains: ["#F2B66B", "#D9772C"],
  "Rice & Biryani": ["#E89B5C", "#C25A1E"],
  Breads: ["#F0C49A", "#D6913F"],
  "South Indian": ["#E8845C", "#C24A2E"],
  Dessert: ["#F3B6C9", "#D9708F"],
  Beverages: ["#C9A0E8", "#9C5FD6"],
};

function CardImage({ category, name, image }) {
  if (image) {
    return <img src={image} alt={name} className="w-full h-full object-cover" />;
  }
  const [from, to] = GRADIENT[category] || [C.primaryLight, C.primary];
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <span className="text-white text-2xl font-bold tracking-wide" style={{ opacity: 0.9 }}>
        {initials}
      </span>
    </div>
  );
}

const INITIAL_ITEMS = [
  // Paste any online image link here, inside the quotes.
  { id: 1, name: "Paneer Tikka", category: "Starter", price: 150, bestSeller: true, available: true, image: "https://img.freepik.com/premium-photo/juicy-paneer-tikka-kebabs-best-indian-fast-food-paneer-tikka-image-graphy_1174497-39165.jpg" },
  { id: 2, name: "Brownie", category: "Dessert", price: 150, bestSeller: true, available: true, image: "https://tse1.explicit.bing.net/th/id/OIP.B8vhCe5ymuBnn8rgWUVeNgHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, name: "Chicken 65", category: "South Indian", price: 150, bestSeller: true, available: true, image: "https://masalaandchai.com/wp-content/uploads/2021/10/Restaurant-Style-Chicken-65-1025x1536.jpg" },
  { id: 4, name: "Chicken Biryani", category: "Rice & Biryani", price: 150, bestSeller: true, available: true, image: "https://static.vecteezy.com/system/resources/thumbnails/039/320/570/small_2x/ai-generated-a-plate-of-indian-chicken-biryani-with-rice-and-chutney-chicken-biryani-concept-photo.jpeg" },
  { id: 5, name: "Paneer Gravy", category: "Mains", price: 150, bestSeller: true, available: true, image: "https://cdn.shopify.com/s/files/1/0720/6010/9039/files/09e4acfe3778136b196f0202b45f49d5.jpg?v=1739876894" },
  { id: 6, name: "Masala Chai", category: "Beverages", price: 150, bestSeller: true, available: true, image: "https://pbs.twimg.com/media/FfGsB9fWAAAURJy.jpg" },
  { id: 7, name: "Butter Naan", category: "Breads", price: 150, bestSeller: true, available: true, image: "https://tse2.mm.bing.net/th/id/OIP.GoJ7X-VzOgaZjCOpGOjnqQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 8, name: "Ice Cream", category: "Dessert", price: 150, bestSeller: true, available: true, image: "https://img.freepik.com/premium-photo/photo-ice-cream-scoops-with-vanilla-chocolate-berry-scoops-topping_729149-1467.jpg" },
  { id: 9, name: "Mutton Biryani", category: "Rice & Biryani", price: 150, bestSeller: true, available: true, image: "https://d1mxd7n691o8sz.cloudfront.net/static/recipe/recipe/2023-03/Mutton-Biryani-Recipe-aa610f14761f45daaf16cc28861e7227_thumbnail_167947671.jpg" },
];

const emptyForm = { name: "", category: CATEGORIES[0], price: "", bestSeller: false, available: true, image: null };

// ---------- sidebar nav data ----------
const NAV_SECTIONS = [
  {
    label: "OVERVIEW",
    items: [
      { icon: LayoutDashboard, label: "Dashboard" },
      { icon: Store, label: "Restaurant Overview" },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { icon: ShoppingCart, label: "Orders" },
      { icon: Receipt, label: "Billing" },
      { icon: ChefHat, label: "Kitchen Monitor" },
      { icon: CalendarCheck, label: "Reservations" },
      { icon: Truck, label: "Delivery Partners" },
    ],
  },
  {
    label: "CATALOG",
    items: [
      { icon: Boxes, label: "Inventory" },
      { icon: ClipboardList, label: "Purchase Orders" },
      { icon: UtensilsCrossed, label: "Menu Management", active: true },
    ],
  },
  {
    label: "PEOPLE",
    items: [
      { icon: Users, label: "Customers" },
      { icon: UserCog, label: "Employees" },
    ],
  },
  {
    label: "INSIGHTS",
    items: [
      { icon: Wallet, label: "Finance" },
      { icon: BarChart3, label: "Reports / Analytics" },
      { icon: Star, label: "Reviews" },
      { icon: Building2, label: "Branches" },
    ],
  },
  {
    label: "SYSTEM",
    items: [{ icon: Settings, label: "Settings" }],
  },
];

// ---------- toggle switch ----------
function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      className="w-9 h-5 rounded-full relative shrink-0 transition-colors"
      style={{ backgroundColor: checked ? C.primary : C.off }}
    >
      <span
        className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform"
        style={{ transform: checked ? "translateX(16px)" : "translateX(0)" }}
      />
    </button>
  );
}

// ---------- add / edit side panel ----------
function ItemSidePanel({ form, setForm, errors, onCancel, onSave, isEdit }) {
  const update = (key, value) => setForm({ ...form, [key]: value });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: "rgba(20,14,8,0.4)" }}
      onMouseDown={(e) => e.target === e.currentTarget && onCancel()}
    >
      <div
        className="w-full max-w-sm h-full overflow-y-auto p-6 shadow-xl"
        style={{ backgroundColor: "#fff", borderLeft: `1px solid ${C.border}` }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold" style={{ color: C.textDark }}>
            {isEdit ? "Edit Item" : "Add Item"}
          </h2>
          <button onClick={onCancel} style={{ color: C.textMuted }}>
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: C.textMuted }}>
              Item image
            </label>
            <div className="flex items-center gap-3">
              <div
                className="w-16 h-16 rounded-xl overflow-hidden shrink-0 flex items-center justify-center"
                style={{ border: `1px solid ${C.border}`, backgroundColor: C.pageBg }}
              >
                {form.image ? (
                  <img src={form.image} alt="preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={20} style={{ color: C.textFaint }} />
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  className="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer text-center"
                  style={{ border: `1px solid ${C.border}`, color: C.textDark }}
                >
                  Upload photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => update("image", reader.result);
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
                {form.image && (
                  <button
                    onClick={() => update("image", null)}
                    className="text-xs font-medium text-left"
                    style={{ color: C.critical.text }}
                  >
                    Remove photo
                  </button>
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: C.textMuted }}>
              Item name
            </label>
            <input
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="e.g. Paneer Tikka"
              className="w-full rounded-xl px-3 py-2 text-sm outline-none"
              style={{ border: `1px solid ${errors.name ? C.critical.text : C.border}`, color: C.textDark }}
            />
            {errors.name && (
              <p className="text-xs mt-1" style={{ color: C.critical.text }}>
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: C.textMuted }}>
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className="w-full rounded-xl px-3 py-2 text-sm outline-none"
              style={{ border: `1px solid ${C.border}`, color: C.textDark, backgroundColor: "#fff" }}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: C.textMuted }}>
              Price (₹)
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              placeholder="0"
              className="w-full rounded-xl px-3 py-2 text-sm outline-none"
              style={{ border: `1px solid ${errors.price ? C.critical.text : C.border}`, color: C.textDark }}
            />
            {errors.price && (
              <p className="text-xs mt-1" style={{ color: C.critical.text }}>
                {errors.price}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between rounded-xl px-3 py-2.5" style={{ backgroundColor: C.pageBg }}>
            <span className="text-sm font-medium" style={{ color: C.textDark }}>
              Best Seller
            </span>
            <ToggleSwitch checked={form.bestSeller} onChange={() => update("bestSeller", !form.bestSeller)} />
          </div>

          <div className="flex items-center justify-between rounded-xl px-3 py-2.5" style={{ backgroundColor: C.pageBg }}>
            <span className="text-sm font-medium" style={{ color: C.textDark }}>
              Available
            </span>
            <ToggleSwitch checked={form.available} onChange={() => update("available", !form.available)} />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-full text-sm font-medium"
            style={{ border: `1px solid ${C.border}`, color: C.textDark }}
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="flex-1 px-4 py-2.5 rounded-full text-sm font-semibold text-white"
            style={{ backgroundColor: C.primary }}
          >
            {isEdit ? "Save Changes" : "Add Item"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------- menu item card ----------
function MenuItemCard({ item, onEdit, onDeleteRequest, onDeleteConfirm, onDeleteCancel, confirming, onToggleAvailability }) {
  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{ backgroundColor: C.cardBg, border: `1px solid ${C.border}` }}
    >
      <div className="relative h-32 w-full">
        <CardImage category={item.category} name={item.name} image={item.image} />
        {item.bestSeller && (
          <span
            className="absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full text-white"
            style={{ backgroundColor: "rgba(43,33,24,0.7)" }}
          >
            Best Seller
          </span>
        )}
      </div>

      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: DOT_COLOR[item.category] || C.primary }}
              />
              <span className="font-semibold text-sm truncate" style={{ color: C.textDark }}>
                {item.name}
              </span>
            </div>
            <div className="text-xs mt-0.5" style={{ color: C.textMuted }}>
              {item.category}
            </div>
          </div>
          <div className="text-sm font-semibold whitespace-nowrap" style={{ color: C.primary }}>
            ₹{item.price}
          </div>
        </div>

        {confirming ? (
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-medium" style={{ color: C.critical.text }}>
              Delete item?
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onDeleteConfirm(item.id)}
                className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white"
                style={{ backgroundColor: C.critical.text }}
              >
                <Check size={11} /> Yes
              </button>
              <button
                onClick={onDeleteCancel}
                className="px-2 py-1 rounded-full text-xs font-medium"
                style={{ border: `1px solid ${C.border}`, color: C.textDark }}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between pt-1">
            <button
              onClick={() => onToggleAvailability(item.id)}
              className="flex items-center gap-2"
            >
              <ToggleSwitch checked={item.available} onChange={() => onToggleAvailability(item.id)} />
              <span className="text-xs font-medium" style={{ color: item.available ? C.textDark : C.textFaint }}>
                {item.available ? "Available" : "Unavailable"}
              </span>
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(item)}
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ border: `1px solid ${C.border}`, color: C.textMuted }}
                title="Edit"
              >
                <Pencil size={13} />
              </button>
              <button
                onClick={() => onDeleteRequest(item.id)}
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ backgroundColor: C.critical.bg, color: C.critical.text }}
                title="Delete"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MenuManagement() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const tabs = ["All", ...CATEGORIES];

  const filtered = items.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = !search.trim() || item.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
    setPanelOpen(true);
  }

  function openEdit(item) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      bestSeller: item.bestSeller,
      available: item.available,
      image: item.image || null,
    });
    setErrors({});
    setPanelOpen(true);
  }

  function closePanel() {
    setPanelOpen(false);
  }

  function handleSave() {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Item name is required";
    if (!form.price || Number(form.price) <= 0) nextErrors.price = "Enter a valid price";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    if (editingId) {
      setItems((prev) =>
        prev.map((it) =>
          it.id === editingId
            ? { ...it, name: form.name.trim(), category: form.category, price: Number(form.price), bestSeller: form.bestSeller, available: form.available, image: form.image }
            : it
        )
      );
    } else {
      const newItem = {
        id: Math.max(0, ...items.map((i) => i.id)) + 1,
        name: form.name.trim(),
        category: form.category,
        price: Number(form.price),
        bestSeller: form.bestSeller,
        available: form.available,
        image: form.image,
      };
      // new item appears first, on the side, so it's immediately visible
      setItems((prev) => [newItem, ...prev]);
      setActiveCategory("All");
    }
    setPanelOpen(false);
  }

  function toggleAvailability(id) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, available: !it.available } : it)));
  }

  function requestDelete(id) {
    setConfirmDeleteId(id);
  }

  function confirmDelete(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setConfirmDeleteId(null);
  }

  return (
    <div className="flex w-full min-h-screen" style={{ backgroundColor: C.pageBg, fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* ---------------- Sidebar ---------------- */}
      <aside
        className="hidden md:flex w-60 flex-col shrink-0 px-3 py-4"
        style={{ backgroundColor: C.cardBg, borderRight: `1px solid ${C.border}` }}
      >
        <div className="flex items-center gap-2 px-2 mb-6">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white"
            style={{ backgroundColor: C.primary }}
          >
            S
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: C.textDark }}>
              Saffron ERP
            </div>
            <div className="text-[11px]" style={{ color: C.textFaint }}>
              Restaurant Suite
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label} className="mb-4">
              <div className="text-[10px] font-semibold tracking-wide px-3 mb-1" style={{ color: C.textFaint }}>
                {section.label}
              </div>
              {section.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm mb-0.5 cursor-default"
                  style={{
                    backgroundColor: item.active ? C.primaryLight : "transparent",
                    color: item.active ? C.primary : C.textDark,
                    fontWeight: item.active ? 600 : 500,
                  }}
                >
                  <item.icon size={16} />
                  {item.label}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 px-2 pt-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white"
            style={{ backgroundColor: C.primary }}
          >
            AR
          </div>
          <div>
            <div className="text-sm font-medium" style={{ color: C.textDark }}>
              Arjun Rao
            </div>
            <div className="text-[11px]" style={{ color: C.textFaint }}>
              Super Admin
            </div>
          </div>
        </div>
      </aside>

      {/* ---------------- Main ---------------- */}
      <div className="flex-1 p-6">
        {/* top bar */}
        <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: C.textDark }}>
              Menu Management
            </h1>
            <p className="text-sm" style={{ color: C.textMuted }}>
              Categories, availability and station mapping
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="hidden md:flex items-center gap-2 rounded-full px-4 py-2 text-sm"
              style={{ border: `1px solid ${C.border}`, color: C.textMuted, backgroundColor: "#fff" }}
            >
              <Search size={15} />
              Search orders, items, customers...
            </div>
            <div
              className="hidden sm:flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium"
              style={{ border: `1px solid ${C.border}`, color: C.textDark, backgroundColor: "#fff" }}
            >
              <MapPin size={14} />
              Bandra Flagship
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ border: `1px solid ${C.border}`, color: C.textMuted, backgroundColor: "#fff" }}
            >
              <Bell size={16} />
            </div>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white"
              style={{ backgroundColor: C.primary }}
            >
              AR
            </div>
          </div>
        </div>

        {/* category tabs + add button */}
        <div className="flex items-center gap-2 mb-5 flex-wrap justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {tabs.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveCategory(tab)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: active ? C.primary : "#fff",
                    color: active ? "#fff" : C.textDark,
                    border: `1px solid ${active ? C.primary : C.border}`,
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white shrink-0"
            style={{ backgroundColor: C.primary }}
          >
            <Plus size={16} /> Add Items
          </button>
        </div>

        <div className="text-xs mb-3 px-1" style={{ color: C.textFaint }}>
          Showing {filtered.length} item{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </div>

        {/* grid */}
        {filtered.length === 0 ? (
          <div
            className="rounded-2xl p-10 text-center text-sm"
            style={{ backgroundColor: "#fff", border: `1px solid ${C.border}`, color: C.textMuted }}
          >
            No items found. Try a different category or search term.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onEdit={openEdit}
                onDeleteRequest={requestDelete}
                onDeleteConfirm={confirmDelete}
                onDeleteCancel={() => setConfirmDeleteId(null)}
                confirming={confirmDeleteId === item.id}
                onToggleAvailability={toggleAvailability}
              />
            ))}
          </div>
        )}
      </div>

      {panelOpen && (
        <ItemSidePanel
          form={form}
          setForm={setForm}
          errors={errors}
          onCancel={closePanel}
          onSave={handleSave}
          isEdit={!!editingId}
        />
      )}
    </div>
  );
}
