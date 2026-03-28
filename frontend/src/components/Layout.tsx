import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

function Layout() {
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark")

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    }
    else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [darkMode])

  return <div className="min-h-screen bg-gray-100 text-black dark:bg-gray-900  dark:text-white">
    <div className="text-right pr-10 pt-5">
      <button onClick={() => setDarkMode(prev => !prev)} className="text-5xl hover:scale-110">{darkMode ? <FaSun className="text-yellow-300"></FaSun> : <FaMoon className="text-blue-700"></FaMoon>}</button>
    </div>
    <Outlet />
  </div>
}

export default Layout