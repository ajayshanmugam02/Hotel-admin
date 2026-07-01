# Saffron ERP – Settings Page

A React app for the Saffron Restaurant ERP settings screen.

## Project Structure

```
saffron-erp/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Icon.jsx                  # Reusable SVG icon
│   │   ├── Sidebar.jsx               # Left navigation
│   │   ├── Topbar.jsx                # Top header bar
│   │   ├── SettingCard.jsx           # Settings grid card
│   │   ├── CheckCircle.jsx           # Toggle button for permissions
│   │   └── RolePermissionsMatrix.jsx # Interactive permissions table
│   ├── data/
│   │   └── constants.js              # Icons, nav, cards, roles data
│   ├── styles/
│   │   └── tokens.js                 # Color tokens & shared style objects
│   ├── App.jsx                       # Root component
│   └── index.js                      # React entry point
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 16+ installed

### Run the app

```bash
npm install
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).
