import { useEffect, useState } from "react";
import api from "../services/api";

export default function Employees() {

    const [employees, setEmployees] = useState([]);

    const [formData, setFormData] = useState({
        fullName: "",
        position: "",
        phone: "",
        email: ""
    });

    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
  try {

    const res = await api.get("https://localhost:7164/api/Employees");

    setEmployees(res.data);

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

 const saveEmployee = async () => {

  try {

    if (
      !formData.fullName ||
      !formData.position ||
      !formData.phone ||
      !formData.email
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editingId === null) {

      await api.post("https://localhost:7164/api/Employees", formData);

      alert("Employee Added Successfully");

    } else {

      await api.put(`https://localhost:7164/api/Employees/${editingId}`, formData);

      alert("Employee Updated Successfully");

    }

    setFormData({
      fullName: "",
      position: "",
      phone: "",
      email: ""
    });

    setEditingId(null);

    loadEmployees();

  } catch (err) {

    console.log(err);

    alert("Operation Failed");

  }

};

   const editEmployee = (employee) => {

  setEditingId(employee.employeeId);

  setFormData({
    fullName: employee.fullName,
    position: employee.position,
    phone: employee.phone,
    email: employee.email
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

};

  const deleteEmployee = async (id) => {

  if (!window.confirm("Delete this employee?")) return;

  try {

    await api.delete(`https://localhost:7164/api/Employees/${id}`);

    alert("Employee Deleted Successfully");

    loadEmployees();

  } catch (err) {

    console.log(err);

    alert("Delete Failed");

  }

};
    const filteredEmployees = employees.filter(emp =>
        emp.fullName.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="p-6">

            <h1 className="text-3xl font-bold text-blue-700 mb-6">
                Employees Management
            </h1>

            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">

                <h2 className="text-xl font-semibold mb-4">

                    {editingId ? "Update Employee" : "Add Employee"}

                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="position"
                        placeholder="Position"
                        value={formData.position}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                </div>

                <button
                    onClick={saveEmployee}
                    className="mt-5  bg-slate-700 hover:bg-slate-700 text-white px-6 py-3 rounded-lg"
                >
                    {editingId ? "Update Employee" : "Save Employee"}
                </button>

            </div>

            <input
                type="text"
                placeholder="Search Employee..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-lg p-3 w-full mb-6"
            />

            <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

                <table className="w-full">

                    <thead className=" bg-slate-700 text-white">

                        <tr>

                            <th className="p-3">ID</th>
                            <th className="p-3">Full Name</th>
                            <th className="p-3">Position</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredEmployees.map((employee) => (

                            <tr
                                key={employee.employeeId}
                                className="border-b hover:bg-gray-100"
                            >

                                <td className="p-3">{employee.employeeId}</td>
                                <td className="p-3">{employee.fullName}</td>
                                <td className="p-3">{employee.position}</td>
                                <td className="p-3">{employee.phone}</td>
                                <td className="p-3">{employee.email}</td>

                                <td className="p-3 flex gap-2">

                                    <button
                                        onClick={() => editEmployee(employee)}
                                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => deleteEmployee(employee.employeeId)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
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