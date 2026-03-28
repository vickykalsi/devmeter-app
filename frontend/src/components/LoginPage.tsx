import { useState } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import useLogout from "../hooks/useLogout";

function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const logout = useLogout()

  async function submitHandler(e: React.SubmitEvent) {
    try {
      e.preventDefault()
      const response = await fetch(`${import.meta.env.VITE_API_URL}/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password }),
        credentials:"include"
      })
      const data = await response.json()
      if (!response.ok)
        throw new Error(data.message)
      toast.success(data.message)
      navigate("/api")
    }
    catch (err) {
      if (err instanceof Error)
        toast.error(err.message)
    }
  }

  return <>
    <form onSubmit={submitHandler} className="flex flex-col items-center gap-5 pt-5 mx-auto w-96">
      <div className="flex items-center gap-2 self-start">
      <label htmlFor="username" className="w-24">username : </label>
      <input type="text" id="username" value={username} onChange={e => setUsername(e.target.value)} autoComplete="off" className="border-2 border-gray-500 rounded text-center p-1 hover:border-4 transition-all dark:text-black"/>
      </div>
      <div className="flex items-center gap-2 self-start">
        <label htmlFor="password" className="w-24">password : </label>
        <input type={showPassword ? `text` : `password`} id="password" value={password} onChange={e => setPassword(e.target.value)} autoCapitalize="off" className="border-2 border-gray-500 rounded p-1 text-center hover:border-4 transition-all dark:text-black"/>
        <span onClick={() => setShowPassword(!showPassword)} className="hover:scale-125 transition-all">{showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}</span>
      </div>
      <button type="submit" className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">login</button>
      <NavLink to="/signup" className="underline hover:text-blue-900 hover:scale-110 transition-all dark:hover:text-emerald-50">signup</NavLink>
      <NavLink to="/edit" className="underline hover:text-blue-900 hover:scale-110 transition-all dark:hover:text-emerald-50">edit username</NavLink>
      <button type="button" onClick={logout} className="bg-blue-400 px-2 rounded cursor-pointer hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">logout</button>
    </form>
  </>
}

export default LoginPage