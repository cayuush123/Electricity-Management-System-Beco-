import { useEffect, useState } from "react";
import api from "../services/api";

export default function Bills() {

  const [bills, setBills] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [meters, setMeters] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    customerId: "",
    meterId: "",
    employeeId: "",
    unitsConsumed: "",
    amount: "",
    billMonth: "",
    dueDate: "",
  
  });

  useEffect(() => {
    loadBills();
    loadCustomers();
    loadMeters();
    loadEmployees();
  }, []);

  const loadBills = async () => {
  try {
    const res = await api.get("https://localhost:7164/api/Bills");
    setBills(res.data);
  } catch (err) {
    console.log(err);
  }
};
 const loadCustomers = async () => {
  const res = await api.get("https://localhost:7164/api/Customers");
  setCustomers(res.data);
};

 const loadMeters = async () => {
  const res = await api.get("https://localhost:7164/api/Meters");
  setMeters(res.data);
};

 const loadEmployees = async () => {
  const res = await api.get("https://localhost:7164/api/Employees");
  setEmployees(res.data);
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const saveBill = async () => {
  try {
    if (
  !formData.customerId ||
  !formData.meterId ||
  !formData.employeeId ||
  !formData.unitsConsumed ||
  !formData.amount ||
  !formData.billMonth ||
  !formData.dueDate
) {
  alert("Please fill all fields");
  return;
}
    {
      alert("Please fill all fields");
      return;
    }

    if (editingId === null) {
      await api.post("https://localhost:7164/api/Bills", formData);
      alert("Bill Added Successfully");
    } else {
      await api.put(`https://localhost:7164/api/Bills/${editingId}`, formData);
      alert("Bill Updated Successfully");
    }

    setFormData({
      customerId: "",
      meterId: "",
      employeeId: "",
      unitsConsumed: "",
      amount: "",
      billMonth: "",
      dueDate: "",
    
    });

    setEditingId(null);

    loadBills();

  } catch (err) {
    console.log(err);
    alert("Operation Failed");
  }
};
  const editBill = (bill) => {

    setEditingId(bill.billId);

    setFormData({
      customerId: bill.customerId,
      meterId: bill.meterId,
      employeeId: bill.employeeId,
      unitsConsumed: bill.unitsConsumed,
      amount: bill.amount,
      billMonth: bill.billMonth,
      dueDate: bill.dueDate.substring(0,10),
      
    });

  };

  const deleteBill = async (id) => {
  if (!window.confirm("Delete Bill?")) return;

  try {
    await api.delete(`https://localhost:7164/api/Bills/${id}`);

    alert("Bill Deleted Successfully");
    loadBills();

  } catch (err) {
    console.log(err);
    console.log(err.response);
    console.log(err.response?.data);

    alert(err.response?.data || "Delete Failed");
  }
};

  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Bills Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">

        <div className="grid md:grid-cols-2 gap-4">

          <select
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Customer</option>

            {customers.map(c=>(
              <option key={c.customerId} value={c.customerId}>
                {c.fullName}
              </option>
            ))}

          </select>

          <select
            name="meterId"
            value={formData.meterId}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >

            <option value="">Select Meter</option>

            {meters.map(m=>(
              <option key={m.meterId} value={m.meterId}>
                {m.meterNumber}
              </option>
            ))}

          </select>

          <select
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >

            <option value="">Select Employee</option>

            {employees.map(e=>(
              <option key={e.employeeId} value={e.employeeId}>
                {e.fullName}
              </option>
            ))}

          </select>

          <input
            type="number"
            name="unitsConsumed"
            placeholder="Units"
            value={formData.unitsConsumed}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />
         <input
  type="number"
  name="amount"
  placeholder="Amount"
  value={formData.amount}
  onChange={handleChange}
  min="0"
  className="border p-3 rounded-lg"
/>

              <input
              type="text"
                name="billMonth"
             placeholder="Bill Month"
             value={formData.billMonth}
            onChange={handleChange}
           className="border p-3 rounded-lg"
              />

          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

         

        </div>

        <button
          onClick={saveBill}
          className="bg-slate-700 text-white px-6 py-3 rounded-lg mt-5"
        >
          {editingId ? "Update Bill" : "Save Bill"}
        </button>

      </div>
      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
      <table className="w-full ">

        <thead className=" bg-slate-700 text-white">

          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Meter</th>
            <th>Employee</th>
            <th>Units</th>
            <th>Amount</th>
            <th>Action</th>
          
          </tr>

        </thead>

        <tbody>

          {bills.map(bill=>(

            <tr key={bill.billId} className="text-center border-b">

              <td>{bill.billId}</td>
              <td>{bill.customerId}</td>
              <td>{bill.meterId}</td>
              <td>{bill.employeeId}</td>
              <td>{bill.unitsConsumed}</td>
              <td>{bill.amount}</td>
             

              <td>

                <button
                  onClick={()=>editBill(bill)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={()=>deleteBill(bill.billId)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
        </div>
    </div>
  

  );
}