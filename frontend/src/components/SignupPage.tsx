import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate,NavLink } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

function SignupPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  async function submitHandler(e: React.SubmitEvent) {
    try {
      e.preventDefault()
      const response = await fetch(`${import.meta.env.VITE_API_URL}/user/signup`, {
        method: "POST",
        body: JSON.stringify({ username, password }),
        headers: {
          "Content-Type": "application/json"
        },
      })
      const data = await response.json()
      if (!response.ok)
        throw new Error(data.message)
      toast.success(data.message)
      navigate("/")
    }
    catch (err) {
      if (err instanceof Error)
        toast.error(err.message)
    }
  }

  return <>
    <form onSubmit={submitHandler} className="flex flex-col mx-auto w-96 pt-5 gap-5 items-center">
      <div className="flex gap-2 items-center self-start">
        <label htmlFor="username" className="w-24">username : </label>
        <input type="text" id="username" value={username} onChange={e => setUsername(e.target.value)} autoComplete="off" className="border-2 border-gray-500 rounded p-1 text-center hover:border-4 transition-all dark:text-black" />
      </div>
      <div className="flex gap-2 items-center self-start">
        <label htmlFor="password" className="w-24">password : </label>
        <input type={showPassword ? `text` : `password`} id="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="off" className="border-2 border-gray-500 rounded p-1 text-center hover:border-4 transition-all dark:text-black" />
        <span onClick={() => setShowPassword(prev => !prev)} className="hover:scale-130 transition-all">{showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}</span>
      </div>
      <button type="submit" className="bg-blue-400 rounded px-2 cursor-pointer hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">signup</button>
      <NavLink to="/" className="underline cursor-pointer hover:text-blue-900 hover:scale-110 transition-all dark:hover:text-emerald-50">home</NavLink>
    </form>
  </>
}

export default SignupPage