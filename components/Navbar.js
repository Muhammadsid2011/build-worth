"use client";
import React from "react";
import Link from "next/link";

export default function Navbar() {


  return (
    <nav className="bg-white dark:bg-slate-900 shadow-sm sticky top-0 z-50 border-b border-gray-200 dark:border-slate-700">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex-1">
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:opacity-80 transition">
              BuildWorth
            </span>
          </Link>

          {/* Navigation Links and Theme Toggle */}
          <div className="flex items-center gap-2 md:gap-4">

            <a
              href="#features"
              className="hidden md:inline-block px-4 py-2 text-sm md:text-base font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              Features
            </a>

            <a
              href="#predict"
              className="px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm md:text-base rounded-lg hover:shadow-lg transition-all duration-200"
            >
              Predict Salary
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
