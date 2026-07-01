import "../styles/billing.css";
import "../styles/kitchen.css";

import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import KitchenColumn from "../components/KitchenColumn";

import { kitchenColumns } from "../data/kitchenData";

function KitchenMonitor() {

  const [columns, setColumns] = useState(kitchenColumns);

  const handleAdvance = (orderId) => {
    alert(`Advance Order ${orderId}`);
  };

  return (
    <div className="billing-layout">

      <Sidebar />

      <div className="billing-content">

        {/* Top Header */}

        <div className="top-section">

          <div className="page-title">

            <h1>Kitchen Monitor</h1>

            <p>Live Kanban - Bandra Flagship</p>

          </div>

          <Header />

        </div>

        {/* Dashboard Cards */}

        <div className="cards-container">

          <DashboardCard
            title="Active Orders"
            value="18"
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

        <div className="kitchen-board">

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

    </div>
  );
}

export default KitchenMonitor;