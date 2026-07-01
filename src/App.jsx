import { BrowserRouter, Routes, Route } from "react-router-dom";

import Billing from "./pages/Billing";
import KitchenMonitor from "./pages/KitchenMonitor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Billing />} />
        <Route path="/kitchen" element={<KitchenMonitor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;