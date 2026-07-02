import "../styles/kitchen.css";
import { useState } from "react";
import DashboardCard from "../components/DashboardCard";
import KitchenColumn from "../components/KitchenColumn";
import { kitchenColumns } from "../data/kitchenData";

export default function KitchenMonitor() {
  const [columns, setColumns] = useState(kitchenColumns);

  const handleAdvance = (orderId) => {
    setColumns((prev) => {
      const next = {
        new: [...prev.new],
        preparing: [...prev.preparing],
        ready: [...prev.ready],
        completed: [...prev.completed],
      };
      let foundOrder = null;
      let currentKey = "";

      for (const key of ["new", "preparing", "ready"]) {
        const idx = prev[key].findIndex((o) => o.id === orderId);
        if (idx !== -1) {
          foundOrder = prev[key][idx];
          currentKey = key;
          next[key].splice(idx, 1);
          break;
        }
      }

      if (foundOrder && currentKey) {
        const nextKey =
          currentKey === "new"
            ? "preparing"
            : currentKey === "preparing"
            ? "ready"
            : "completed";
        if (nextKey === "ready") {
          foundOrder.time = "Ready 0:00";
        } else if (nextKey === "completed") {
          const now = new Date();
          foundOrder.time = now.toLocaleTimeString("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).toLowerCase();
        }
        next[nextKey].push(foundOrder);
      }
      return next;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Dashboard Cards */}
      <div className="cards-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        <DashboardCard
          title="Active Orders"
          value={String(columns.new.length + columns.preparing.length + columns.ready.length)}
          subtitle="Orders in Progress"
          badge="Live"
        />
        <DashboardCard
          title="Avg Prep Time"
          value="14 min"
          subtitle="Target: 15 min"
          badge="On Track"
        />
        <DashboardCard
          title="Kitchen Efficiency"
          value="92%"
          subtitle="Compared to Yesterday"
          badge="+4%"
        />
        <DashboardCard
          title="Urgent Alerts"
          value="2"
          subtitle="Orders Delayed"
          badge="Attention"
        />
      </div>

      {/* Kanban Board */}
      <div className="kitchen-board" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, marginTop: 0 }}>
        <KitchenColumn
          title="New Orders"
          orders={columns.new}
          onAdvance={handleAdvance}
        />
        <KitchenColumn
          title="Preparing"
          orders={columns.preparing}
          onAdvance={handleAdvance}
        />
        <KitchenColumn
          title="Ready"
          orders={columns.ready}
          onAdvance={handleAdvance}
        />
        <KitchenColumn
          title="Completed"
          orders={columns.completed}
          onAdvance={handleAdvance}
        />
      </div>
    </div>
  );
}
