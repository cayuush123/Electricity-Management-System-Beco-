import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Employees from "./pages/Employees";
import Meters from "./pages/Meters";
import Bills from "./pages/Bills";
import Payments from "./pages/Payments";

import Layout from "./components/Layout.jsx";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/meters" element={<Meters />} />
          <Route path="/bills" element={<Bills />} />
          <Route path="/payments" element={<Payments />} />
        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;