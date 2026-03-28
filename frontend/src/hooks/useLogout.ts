import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function useLogout() {
  const navigate = useNavigate()
  async function logout() {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/logout`,{
        method:"POST",
        credentials:"include"
      })
      if (!response.ok)
        throw new Error()
      const data = await response.json()
      toast.success(data.message)
      navigate("/")
    }
    catch (err) {
      if (err instanceof Error)
        toast.error("can't log you out! Something went wrong")
    }
  }
  return logout
}

export default useLogout