import { useEffect, useState } from "react";
import api from "../services/api";

export default function Meters() {

  const [meters, setMeters] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [formData, setFormData] = useState({
    meterNumber: "",
    customerId: "",
    installationDate: "",
    status: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadMeters();
    loadCustomers();
  }, []);

  const loadMeters = async () => {
  try {
    const res = await api.get("https://localhost:7164/api/Meters");
    setMeters(res.data);
  } catch (err) {
    console.log(err);
  }
};

  const loadCustomers = async () => {
  try {
    const res = await api.get("https://localhost:7164/api/Customers");
    setCustomers(res.data);
  } catch (err) {
    console.log(err);
  }
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const saveMeter = async () => {

  try {

    if (
      !formData.meterNumber ||
      !formData.customerId ||
      !formData.installationDate ||
      !formData.status
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editingId === null) {

      await api.post("https://localhost:7164/api/Meters", formData);

      alert("Meter Added Successfully");

    } else {

      await api.put(`https://localhost:7164/api/Meters/${editingId}`, formData);

      alert("Meter Updated Successfully");

    }

    setFormData({
      meterNumber: "",
      customerId: "",
      installationDate: "",
      status: ""
    });

    setEditingId(null);

    loadMeters();

  } catch (err) {

    console.log(err);

    alert("Operation Failed");

  }

};

  const editMeter = (meter) => {

  setEditingId(meter.meterId);

  setFormData({
    meterNumber: meter.meterNumber,
    customerId: meter.customerId,
    installationDate: meter.installationDate?.substring(0, 10),
    status: meter.status
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

};

  const deleteMeter = async (id) => {
  if (!window.confirm("Delete this meter?")) return;

  try {
    await api.delete(`https://localhost:7164/api/Meters/${id}`);

    alert("Meter Deleted Successfully");

    loadMeters();

  } catch (err) {
    console.log(err);
    console.log(err.response?.data);

    alert(err.response?.data || "Delete Failed");
  }
};
  const filteredMeters = meters.filter(m =>
    m.meterNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Meter Management
      </h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">

        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Update Meter" : "Add Meter"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            name="meterNumber"
            placeholder="Meter Number"
            value={formData.meterNumber}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Customer</option>

            {customers.map(customer => (
              <option
                key={customer.customerId}
                value={customer.customerId}
              >
                {customer.fullName}
              </option>
            ))}

          </select>

          <input
            type="date"
            name="installationDate"
            value={formData.installationDate}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

        <button
          onClick={saveMeter}
          className="mt-5 bg-slate-700 hover:bg-slate-700 text-white px-6 py-3 rounded-lg"
        >
          {editingId ? "Update Meter" : "Save Meter"}
        </button>

      </div>

      <input
        type="text"
        placeholder="Search Meter..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded-lg w-full mb-6"
      />

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="w-full">

          <thead className=" bg-slate-700 text-white">

            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Meter Number</th>
              <th className="p-3">Customer ID</th>
              <th className="p-3">Installation Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {filteredMeters.map((meter) => (

              <tr
                key={meter.meterId}
                className="border-b hover:bg-gray-100"
              >

                <td className="p-3">{meter.meterId}</td>
                <td className="p-3">{meter.meterNumber}</td>
                <td className="p-3">{meter.customerId}</td>
                <td className="p-3">
                  {meter.installationDate?.substring(0,10)}
                </td>
                <td className="p-3">{meter.status}</td>

                <td className="p-3 flex gap-2">

                  <button
                    onClick={() => editMeter(meter)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteMeter(meter.meterId)}
                    className="bg-red-600 text-white px-4 py-2 rounded"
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