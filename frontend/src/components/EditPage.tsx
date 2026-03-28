import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import useLogout from "../hooks/useLogout";
import { NavLink } from "react-router-dom";

function EditPage() {
  const [username, setUsername] = useState("")
  const [newUsername, setNewUsername] = useState("")
  const logout=useLogout()
  useEffect(() => {
    async function getUser() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/get-username`, {
          credentials: "include"
        })
        const data = await response.json()
        if (!response.ok)
          throw new Error()
        setUsername(data.data.username)
      }
      catch (err) {
        if (err instanceof Error)
          toast.error("can't fetch your username")
      }
    }
    getUser()
  }, [])

  async function submitHandler(e: React.SubmitEvent) {
    try {
      e.preventDefault()
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/edit-username`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ newUsername })
      })
      const data = await response.json()
      if (!response.ok)
        throw new Error(data.message)
      toast.success(data.message)
      setUsername(newUsername)
    }
    catch (err) {
      if (err instanceof Error)
        toast.error(err.message)
    }
  }

  return <>
    <form onSubmit={submitHandler} className="flex flex-col w-96 items-center gap-5 mx-auto pt-5">
      <h1>Signed in as : {username}</h1>
      <label htmlFor="newUsername">new username : </label>
      <input type="text" id="newUsername" value={newUsername} onChange={e => setNewUsername(e.target.value)} className="border-2 border-gray-400 text-center rounded hover:border-4 transition-all dark:text-black"/>
      <button type="submit" className="bg-blue-400 px-2 rounded cursor-pointer hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">change username</button>
      <NavLink to="/api" className="underline cursor-pointer hover:text-blue-900 hover:scale-110 transition-all dark:hover:text-emerald-50">see and set your api keys</NavLink>
      <NavLink to="/" className="underline cursor-pointer hover:text-blue-900 hover:scale-110 transition-all dark:hover:text-emerald-50">home</NavLink>
      <button onClick={logout} className="bg-blue-400 rounded px-2 hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">logout</button>
    </form>
  </>
}

export default EditPage