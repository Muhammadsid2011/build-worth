"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const isDarkMode = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
    setIsDark(isDarkMode);
  };

  return (
    <nav className="navbar bg-white dark:bg-slate-900 shadow-md sticky top-0 z-50 border-b border-gray-200 dark:border-slate-700">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost normal-case text-xl font-bold">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            BuildWorth
          </span>
        </Link>
      </div>
      <div className="flex-none gap-2">
        <button
          onClick={toggleTheme}
          className="btn btn-sm btn-circle btn-ghost"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.293 3.293a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L10 1.586 7.707.293a1 1 0 00-1.414 1.414l3 3z"></path>
              <path d="M10 5a1 1 0 011 1v4a1 1 0 11-2 0V6a1 1 0 011-1z"></path>
              <path d="M10 15a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1z"></path>
              <path d="M10 10a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 11.414l-2.293 2.293a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 10z"></path>
              <path d="M3.293 10a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L4 11.414l-2.293 2.293a1 1 0 01-1.414-1.414l3-3a1 1 0 010-1.414z"></path>
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
            </svg>
          )}
        </button>
        <a
          href="/#features"
          className="btn btn-ghost btn-sm"
        >
          Features
        </a>
        <a
          href="/#predict"
          className="btn btn-primary btn-sm"
        >
          Predict Salary
        </a>
      </div>
    </nav>
  );
}
