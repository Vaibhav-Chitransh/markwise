import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import { api } from "../lib/api";

const Signin = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  const handleFormSubmit = async (e : React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if(!username || !password) alert("All fields are required.");

    try {
      const response = await api.post("/signin", {username, password});
      localStorage.setItem("token", response.data.token);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="w-full min-h-lvh flex flex-col justify-center items-center gap-4">
        <div className="flex flex-col items-center justify-center gap-6 lg:w-1/5 md:w-1/2 sm:w-full px-6 py-8 inset-shadow-sm inset-shadow-neutral-200">
            <p className="text-2xl font-bold">Login to your Account</p>
            <input type="text" placeholder="username" className="border-b-gray-800 outline-none p-2 w-full shadow-lg" value={username} onChange={(e : React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)} />
            <input type="password" placeholder="password" className="border-b-gray-800 outline-none p-2 w-full shadow-lg" value={password} onChange={(e : React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />
            <button className="bg-gray-800 text-white px-4 py-2 rounded-md cursor-pointer w-full" onClick={handleFormSubmit}>Signin</button>
            <span className="text-gray-600">Didn't have an account? <Link to='/signup' className="text-blue-600">Signup</Link></span>
        </div>
    </div>
  )
}

export default Signin