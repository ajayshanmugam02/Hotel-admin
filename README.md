# Saffron ERP — Restaurant Suite

A complete React + Vite restaurant management dashboard with a warm cream/saffron theme.

## Run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Features

Sidebar pages: Dashboard, Orders, Billing, Kitchen Monitor, Inventory, Purchase Orders, Menu Management, Customers, Finance, Reports & Analytics, Settings.

- Live clock in the top bar (updates every second)
- Branch switcher dropdown
- Orders: filter tabs, search, CSV export, New Order modal, pagination
- Kitchen Monitor: drag-style ticket flow (New → Preparing → Ready)
- Inventory & Menu & Purchase Orders: add / edit / remove with modals
- Charts (recharts): revenue area chart, order mix donut, finance bar, reports
- All sample data lives in `src/data/sampleData.js`

## Stack

React 19 · Vite · React Router v7 · Recharts · Lucide icons · plain CSS.
