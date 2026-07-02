import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaUserTie,
  FaBolt,
  FaFileInvoiceDollar,
  FaMoneyBillWave,
  FaUserShield,
} from "react-icons/fa";

function Sidebar() {
  const links = [
   
  { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
  { name: "Customers", path: "/customers", icon: <FaUsers /> },
  { name: "Employees", path: "/employees", icon: <FaUserTie /> },
  { name: "Meters", path: "/meters", icon: <FaBolt /> },
  { name: "Bills", path: "/bills", icon: <FaFileInvoiceDollar /> },
  { name: "Payments", path: "/payments", icon: <FaMoneyBillWave /> },
];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen">
      <h1 className="text-2xl font-bold text-center py-6 border-b">
        BECO EMS
      </h1>

      <div className="mt-5">
        {links.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-4 hover:bg-blue-600 ${
                isActive ? "bg-blue-600" : ""
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;