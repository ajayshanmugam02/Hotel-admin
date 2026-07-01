import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Orders from './pages/Orders.jsx'
import Billing from './pages/Billing.jsx'
import KitchenMonitor from './pages/KitchenMonitor.jsx'
import Inventory from './pages/Inventory.jsx'
import MenuManagement from './pages/MenuManagement.jsx'
import Employees from './pages/Employees.jsx'
import Finance from './pages/Finance.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/kitchen" element={<KitchenMonitor />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/menu" element={<MenuManagement />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
