import Link from "next/link";
import { useState, useEffect } from "react";

export default function Layout({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600 dark:text-blue-400">
            E-Shop
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/products" className="hover:text-blue-500 transition">
              Products
            </Link>

            <Link href="/cart" className="hover:text-blue-500 transition">
              Cart
            </Link>

            <button
              onClick={toggleTheme}
              className="bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-lg text-sm"
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto px-4 py-10 w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 shadow-inner">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm">
          © {new Date().getFullYear()} E-Shop. Built with Next.js.
        </div>
      </footer>

    </div>
  );
}