import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";



function Navbar() {

  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  navigate("/");
};
return (
  <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

  <h1 className="text-2xl font-bold text-slate-700">
    BECO Electricity Management System
  </h1>

  <button
    onClick={handleLogout}
    className="flex items-center gap-2 bg-slate-700 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
  >
    <FaSignOutAlt />
    Logout
  </button>

</div>
  );
}

export default Navbar;