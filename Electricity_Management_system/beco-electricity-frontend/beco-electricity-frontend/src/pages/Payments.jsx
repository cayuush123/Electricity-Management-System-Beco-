import { useEffect, useState } from "react";
import api from "../services/api";

export default function Payments() {

    const [payments, setPayments] = useState([]);
    const [bills, setBills] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        billId: "",
        amount: "",
        paymentDate: "",
        paymentMethod: ""
    });

    useEffect(() => {
        loadPayments();
        loadBills();
    }, []);

   const loadPayments = async () => {
  try {
    const res = await api.get("https://localhost:7164/api/Payments");
    setPayments(res.data);
  } catch (err) {
    console.log(err);
  }
};

   const loadBills = async () => {
  try {
    const res = await api.get("https://localhost:7164/api/Bills");
    setBills(res.data);
  } catch (err) {
    console.log(err);
  }
};

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

  const savePayment = async () => {
  try {

    if (
      !formData.billId ||
      !formData.amount ||
      !formData.paymentDate ||
      !formData.paymentMethod
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editingId === null) {

      await api.post("https://localhost:7164/api/Payments", formData);

      alert("Payment Added Successfully");

    } else {

      await api.put(`https://localhost:7164/api/Payments/${editingId}`, formData);

      alert("Payment Updated Successfully");

    }

    setEditingId(null);

    setFormData({
      billId: "",
      amount: "",
      paymentDate: "",
      paymentMethod: ""
    });

    loadPayments();

  } catch (err) {
    console.log(err);
    alert("Operation Failed");
  }
};

   const editPayment = (payment) => {

  setEditingId(payment.paymentId);

  setFormData({
    billId: payment.billId,
    amount: payment.amount,
    paymentDate: payment.paymentDate.substring(0, 10),
    paymentMethod: payment.paymentMethod
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

};

    const deletePayment = async (id) => {

  if (!window.confirm("Delete Payment?")) return;

  try {

    await api.delete(`https://localhost:7164/api/Payments/${id}`);

    alert("Payment Deleted Successfully");

    loadPayments();

  } catch (err) {

    console.log(err);
    alert("Delete Failed");

  }

};
    return (

        <div className="p-6">

            <h1 className="text-3xl font-bold text-blue-700 mb-6">
                Payments Management
            </h1>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

                <div className="grid md:grid-cols-2 gap-4">

                    <select
                        name="billId"
                        value={formData.billId}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    >
                        <option value="">Select Bill</option>

                        {bills.map((bill) => (

                            <option
                                key={bill.billId}
                                value={bill.billId}
                            >
                                Bill #{bill.billId}
                            </option>

                        ))}

                    </select>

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
                        type="date"
                        name="paymentDate"
                        value={formData.paymentDate}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <select
                        name="paymentMethod"
                        value={formData.paymentMethod}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    >
                        <option value="">Payment Method</option>
                        <option value="Cash">Cash</option>
                        <option value="EVC Plus">EVC Plus</option>
                        <option value="Premier Wallet">Premier Wallet</option>
                        <option value="Zaad">Zaad</option>
                        <option value="Bank">Bank</option>
                    </select>

                </div>

                <button
                    onClick={savePayment}
                    className=" bg-slate-700 hover:bg-slate-700 text-white px-6 py-3 rounded-lg mt-5"
                >
                    {editingId ? "Update Payment" : "Save Payment"}
                </button>

            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

                <table className="w-full">

                    <thead className=" bg-slate-700 text-white">

                        <tr>

                            <th className="p-3">ID</th>
                            <th className="p-3">Bill ID</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Payment Date</th>
                            <th className="p-3">Payment Method</th>
                            <th className="p-3">Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {payments.map((payment) => (

                            <tr
                                key={payment.paymentId}
                                className="border-b hover:bg-gray-100 text-center"
                            >

                                <td className="p-3">{payment.paymentId}</td>
                                <td className="p-3">{payment.billId}</td>
                                <td className="p-3">{payment.amount}</td>
                                <td className="p-3">
                                    {payment.paymentDate.substring(0,10)}
                                </td>
                                <td className="p-3">{payment.paymentMethod}</td>

                                <td className="p-3">

                                    <button
                                        onClick={() => editPayment(payment)}
                                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded mr-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deletePayment(payment.paymentId)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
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