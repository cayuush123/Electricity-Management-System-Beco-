import { useEffect, useState } from "react";
import api from "../services/api";
import {
  FaUsers,
  FaBolt,
  FaFileInvoiceDollar,
  FaMoneyBillWave,
  FaUserTie,
  FaUserShield,
} from "react-icons/fa";

export default function Dashboard() {
  
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [totalMeters, setTotalMeters] = useState(0);
  const [totalBills, setTotalBills] = useState(0);
  const [totalPayments, setTotalPayments] = useState(0);
  const [totalEmployees, setTotalEmployees] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
     
      const customers = await api.get("https://localhost:7164/api/Customers");
      const meters = await api.get("https://localhost:7164/api/Meters");
      const bills = await api.get("https://localhost:7164/api/Bills");
      const payments = await api.get("https://localhost:7164/api/Payments");
      const employees = await api.get("https://localhost:7164/api/Employees");

     
      setTotalCustomers(customers.data.length);
      setTotalMeters(meters.data.length);
      setTotalBills(bills.data.length);
      setTotalPayments(payments.data.length);
      setTotalEmployees(employees.data.length);
    } catch (error) {
      console.log(error);
    }
  }

  const cards = [
 
    {
      title: "Customers",
      total: totalCustomers,
      color: "bg-green-600",
      icon: <FaUsers size={35} />,
    },
    {
      title: "Meters",
      total: totalMeters,
      color: "bg-yellow-500",
      icon: <FaBolt size={35} />,
    },
    {
      title: "Bills",
      total: totalBills,
      color: "bg-red-500",
      icon: <FaFileInvoiceDollar size={35} />,
    },
    {
      title: "Payments",
      total: totalPayments,
      color: "bg-purple-600",
      icon: <FaMoneyBillWave size={35} />,
    },
    {
      title: "Employees",
      total: totalEmployees,
      color: "bg-cyan-600",
      icon: <FaUserTie size={35} />,
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-700 mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className={`${card.color} rounded-xl shadow-lg text-white p-6`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg">{card.title}</h2>

                <h1 className="text-4xl font-bold mt-2">
                  {card.total}
                </h1>
              </div>

              {card.icon}
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}