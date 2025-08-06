import React, { useState, useEffect } from "react";
import Home from "./pages/Home";

const App = () => {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-900 text-gray-900 dark:text-white">
      <Home toggleDark={() => setDarkMode(!darkMode)} />
    </div>
  );
};

export default App;
