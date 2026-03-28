import { useState, useEffect, useCallback } from "react"
import toast from "react-hot-toast"
import { NavLink } from "react-router-dom"
import useLogout from "../hooks/useLogout"

interface fetchedApiKey {
  id: string,
  key_prefix: string,
  status: string,
  suspended_until: string
}

function ApiPage() {
  const [userApiKeys, setUserApiKeys] = useState<fetchedApiKey[]>([])
  const [hasFetched, setHasFetched] = useState(false)
  const [error, setError] = useState(false)
  const [newKey, setNewKey] = useState<string | null>(null)
  const logout = useLogout()
  const [errorShown, setErrorShown] = useState(false)

  const getUserApiKeys = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/get-user-keys`, {
        credentials: "include"
      })
      if (!response.ok)
        throw new Error()
      const data = await response.json()
      setUserApiKeys(prev => JSON.stringify(prev) === JSON.stringify(data.data) ? prev : data.data)
      setHasFetched(true)
      setErrorShown(false)
    }
    catch (err) {
      if (err instanceof Error && !errorShown)
        toast.error("can't fetch your api keys! Something went wrong")
      setError(true)
      setErrorShown(true)
    }
  }, [errorShown])

  useEffect(() => {
    getUserApiKeys()
    const id = setInterval(getUserApiKeys, 5000)
    return () => clearInterval(id)
  }, [getUserApiKeys])

  async function addKeyHandler() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/create`, {
        credentials: "include"
      })
      if (!response.ok)
        throw new Error()
      const data = await response.json()
      toast.success(data.message)
      setNewKey(data.data.key_prefix)
      setUserApiKeys(prev => [...prev, { id: data.data.id, key_prefix: data.data.key_prefix, status: data.data.status, suspended_until: data.data.suspended_until }])
    }
    catch (err) {
      if (err instanceof Error)
        toast.error("can't add a new api key! Something went wrong")
    }
  }

  async function deleteKeyHandler(id: string) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/delete`, {
        method: "POST",
        body: JSON.stringify({ id }),
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include"
      })
      if (!response.ok)
        throw new Error()
      const data = await response.json()
      toast.success(data.message)
      setUserApiKeys(prev => prev.filter(userApiKey => userApiKey.id !== id))
      setNewKey(null)
    }
    catch (err) {
      if (err instanceof Error)
        toast.error("can't delete this api key! Something went wrong")
    }
  }

  async function activeKeyHandler(apiKey: fetchedApiKey) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/mark-active`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ keyId: apiKey.id })
      })
      if (!response.ok)
        throw new Error()
      const data = await response.json()
      setUserApiKeys(prev => prev.map(key => key.id === apiKey.id ? { ...key, status: "active" } : key))
      toast.success(data.message)
    }
    catch (err) {
      if (err instanceof Error)
        toast.error("can't activate the key! Something went wrong")
    }
  }

  async function inactiveKeyHandler(apiKey: fetchedApiKey) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/mark-inactive`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ keyId: apiKey.id })
      })
      if (!response.ok)
        throw new Error()
      const data = await response.json()
      setUserApiKeys(prev => prev.map(key => key.id === apiKey.id ? { ...key, status: "inactive" } : key))
      toast.success(data.message)
    }
    catch (err) {
      if (err instanceof Error)
        toast.error("can't deactivate the key! Something went wrong")
    }
  }

  async function copyKeyHandler() {
    await navigator.clipboard.writeText(newKey!)
    toast.success("key successfully copied")
    setNewKey(null)
  }

  return <div className="flex flex-col mx-auto w-xl items-center gap-5 pt-5">
    <div className="flex flex-col gap-5 w-[70vw] sm:w-[90vw] lg:w-[65vw] max-h-52 border rounded p-5 border-gray-500 overflow-y-auto [scrollbar-gutter:stable]">
      {!error ? hasFetched ? userApiKeys.length > 0 ? userApiKeys.map(apiKey =>
        <div key={apiKey.id} className="flex flex-col sm:flex-row mx-auto gap-5 items-start sm:items-center m-2 border-gray-400 border p-3 rounded">
          <h2 className="w-40">{apiKey.key_prefix}********</h2>
          <button onClick={() => deleteKeyHandler(apiKey.id)} className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">delete</button>
          <button onClick={() => activeKeyHandler(apiKey)} disabled={apiKey.status === "active" || apiKey.status === "suspended"} className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all disabled:bg-gray-400 disabled:text-gray-700 disabled:hover:scale-100 disabled:cursor-not-allowed">mark active</button>
          <button onClick={() => inactiveKeyHandler(apiKey)} disabled={apiKey.status === "inactive" || apiKey.status === "suspended"} className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all  disabled:bg-gray-400 disabled:text-gray-700 disabled:hover:scale-100 disabled:cursor-not-allowed">mark inactive</button>
          {apiKey.status === "suspended" && <h4>key is suspended due to high usage , it will be activated at {new Date(apiKey.suspended_until).toLocaleString()}</h4>}
        </div>) : <h2>no api keys found for you</h2> : <h2>fetching your api keys...</h2> : <h2>can't display your api keys</h2>}
    </div>
    <button type="button" onClick={addKeyHandler} className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all disabled:bg-gray-400 disabled:test-gray-700">generate a new key</button>
    {newKey ? <div className="flex flex-col items-center mx-auto gap-5 text-center p-5 w-md"><h3 className="font-bold">Your new key : {newKey}********, you will only see it once so copy it</h3><button className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all" onClick={copyKeyHandler}>copy new api</button></div> : null}
    <NavLink to="/edit" className="underline hover:text-blue-900 hover:scale-110 transition-all dark:hover:text-emerald-50">edit username</NavLink>
    <button onClick={logout} className="cursor-pointer bg-blue-400 px-2 rounded hover:bg-blue-700 hover:text-white hover:scale-110 transition-all">logout</button>
  </div>
}

export default ApiPage