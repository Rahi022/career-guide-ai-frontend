import { useEffect, useState } from "react";
import CareerForm from "./components/CareerForm";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      {/* Theme Toggle */}
      <button
        className="theme-toggle"
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
      >
        {theme === "light" ? "🌗 Dark Mode" : "☀️ Light Mode"}
      </button>

      <CareerForm />
    </>
  );
}

export default App;
