import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBolt } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

   if (username === "admin" && password === "123456") {
  localStorage.setItem("isLoggedIn", "true");
  navigate("/dashboard");

    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
 <div className="min-h-screen bg-gray-500 flex items-center justify-center">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10">

        <div className="flex justify-center mb-5">
          <div className="bg-gray-600 w-20 h-20 rounded-full flex items-center justify-center">
            <FaBolt className="text-white text-4xl" />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center text-gray-600">
          BECO EMS
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Electricity Management System
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter Username"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-gray-600"
              value={username}
              onChange={(e)=>setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-600"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
          </div>

          <div className="flex justify-between items-center text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox"/>
              Remember me
            </label>

            <a
              href="#"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </a>

          </div>

          <button
            type="submit"
            className="w-full bg-gray-600 hover:bg-gray-600 text-white py-3 rounded-xl font-bold transition"
          >
            LOGIN
          </button>

        </form>

       

      </div>

    </div>
  );
}