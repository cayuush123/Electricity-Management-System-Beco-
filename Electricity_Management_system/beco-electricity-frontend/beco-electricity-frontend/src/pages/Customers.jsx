import { useEffect, useState } from "react";
import api from "../services/api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    email: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      const res = await api.get("https://localhost:7164/api/Customers");
      setCustomers(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load customers");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveCustomer = async () => {
    try {
      if (
        !formData.fullName ||
        !formData.phone ||
        !formData.address ||
        !formData.email
      ) {
        alert("Please fill all fields");
        return;
      }

      if (editingId === null) {
        await api.post("https://localhost:7164/api/Customers", formData);
        alert("Customer Added Successfully");
      } else {
        await api.put(`https://localhost:7164/api/Customers/${editingId}`, formData);
        alert("Customer Updated Successfully");
      }

      setFormData({
        fullName: "",
        phone: "",
        address: "",
        email: "",
      });

      setEditingId(null);

      loadCustomers();

    } catch (err) {
      console.log(err);
      alert("Operation Failed");
    }
  };

  const editCustomer = (customer) => {
    setEditingId(customer.customerId);

    setFormData({
      fullName: customer.fullName,
      phone: customer.phone,
      address: customer.address,
      email: customer.email,
    });
  };

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
      await api.delete(`https://localhost:7164/api/Customers/${id}`);

      alert("Customer Deleted Successfully");

      loadCustomers();

    } catch (err) {
      console.log(err);
      alert("Delete Failed");
    }
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Customers Management
      </h1>
            {/* Form */}

      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Update Customer" : "Add Customer"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

        </div>

        <button
          onClick={saveCustomer}
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {editingId ? "Update Customer" : "Save Customer"}
        </button>

      </div>

      {/* Search */}

      <div className="mb-6">

        <input
          type="text"
          placeholder="Search Customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg p-3"
        />

      </div>

      {/* Table */}

      <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-700 text-white">

            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Full Name</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Address</th>
              <th className="p-3">Email</th>
              <th className="p-3">Actions</th>
            </tr>

          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
  filteredCustomers.map((customer) => (
    <tr
      key={customer.customerId}
      className="border-b hover:bg-gray-100"
    >
      <td className="p-3">{customer.customerId}</td>
      <td className="p-3">{customer.fullName}</td>
      <td className="p-3">{customer.phone}</td>
      <td className="p-3">{customer.address}</td>
      <td className="p-3">{customer.email}</td>

      <td className="p-3 flex gap-2">

        <button
          onClick={() => editCustomer(customer)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
        >
          Edit
        </button>

        <button
          onClick={() => deleteCustomer(customer.customerId)}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
        >
          Delete
        </button>

      </td>
    </tr>
  ))
) : (
  <tr>
    <td
      colSpan="6"
      className="text-center p-6 text-gray-500"
    >
      No Customers Found
    </td>
  </tr>
)}

          </tbody>
        </table>
      </div>

    </div>
  );
}
        