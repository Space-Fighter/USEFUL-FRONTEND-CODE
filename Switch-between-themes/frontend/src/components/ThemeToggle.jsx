// src/components/ThemeToggle.jsx
import React from "react";

export default function ThemeToggle({ currentMode, toggleMode }) {
  const isDark = currentMode === "dark";

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={toggleMode}
        className={`h-10 w-10 rounded-full text-lg flex items-center justify-center border shadow-md transition-all duration-300 hover:scale-105 focus:outline-none shrink-0
          ${isDark 
            ? "bg-neutral border-neutral-focus text-neutral-content" 
            : "bg-base-200 border-base-300 text-base-content"
          }`}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        <span className="leading-none flex items-center justify-center">
          {isDark ? "🌙" : "☀️"}
        </span>
      </button>
      
      {/* 📝 Empty label slot to maintain perfect vertical parity with the dropdown */}
      <span className="text-[10px] uppercase font-bold opacity-0 pointer-events-none select-none">
        Space
      </span>
    </div>
  );
}