// src/components/ThemeDropdown.jsx
import React, { useState, useRef, useEffect } from "react";

// Mock Authentication Functions 
const isLogin = () => false; 
const isPro = () => isLogin() && false; 

export default function ThemeDropdown({ 
  lightThemes, 
  darkThemes, 
  currLightTheme, 
  currDarkTheme, 
  updatePreference 
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [authMessage, setAuthMessage] = useState("");
  
  // 🔓 Free tier configurations
  const freeThemes = ["light", "dark"];

  // 🕒 Refs to hold our timer IDs securely across renders
  const revertTimerRef = useRef(null);
  const messageTimerRef = useRef(null);

  // Cleanup timers if the component unmounts to prevent memory leaks
  useEffect(() => {
    return () => {
      clearTimeout(revertTimerRef.current);
      clearTimeout(messageTimerRef.current);
    };
  }, []);

  const handleThemeSelect = (modeType, themeName) => {
    // Clear any existing active preview timers from a previous click
    clearTimeout(revertTimerRef.current);
    clearTimeout(messageTimerRef.current);
    setAuthMessage("");

    // Case 1: It's a free theme -> Apply permanently
    if (freeThemes.includes(themeName)) {
      updatePreference(modeType, themeName);
      setIsOpen(false);
      return;
    }

    // Determine the warning message based on auth state
    const warning = !isLogin() 
      ? "Log in to access more themes. 🔒" 
      : "Subscribe to Pro for this theme! 💎";

    // Case 2: User is NOT Pro -> Trigger the 5-second sneak peek preview
    if (!isPro()) {
      // 1. Capture what their stable free theme choice was BEFORE clicking
      const originalFreeTheme = modeType === "light" ? currLightTheme : currDarkTheme;

      // 2. Instantly apply premium theme preview
      updatePreference(modeType, themeName);
      setAuthMessage(warning);

      // 3. Set a 3-second timer to clear the popup message
      messageTimerRef.current = setTimeout(() => {
        setAuthMessage("");
      }, 3000);

      // 4. Set a 5-second timer to revert back to their original free theme
      revertTimerRef.current = setTimeout(() => {
        updatePreference(modeType, originalFreeTheme);
      }, 5000);

      return;
    }

    // Case 3: User IS Pro -> Apply permanently
    updatePreference(modeType, themeName);
    setIsOpen(false);
  };

  // 🎨 Reusable Theme Card Component
  const ThemeCard = ({ theme, modeType }) => {
    const isActive = (modeType === "light" && theme === currLightTheme) || 
                     (modeType === "dark" && theme === currDarkTheme);

    return (
      <button
        onClick={() => handleThemeSelect(modeType, theme)}
        data-theme={theme}
        className={`relative w-full text-left bg-base-100 text-base-content hover:border-primary outline-base-content overflow-hidden rounded-lg border-2 transition-all shadow-sm
          ${isActive ? "border-primary" : "border-base-content/10"}`}
      >
        <div className="absolute top-2 right-2 flex gap-1 z-10 drop-shadow-md">
          {!freeThemes.includes(theme) && <span className="text-xs">💎</span>}
          {isActive && <span className="text-xs">✅</span>}
        </div>
        
        <div className="w-full cursor-pointer font-sans p-3">
          <div className="font-bold text-sm capitalize mb-2">{theme}</div>
          
          <div className="flex flex-wrap gap-1">
            <div className="bg-primary flex aspect-square w-5 items-center justify-center rounded lg:w-6">
              <span className="text-primary-content text-[10px] font-bold">A</span>
            </div>
            <div className="bg-secondary flex aspect-square w-5 items-center justify-center rounded lg:w-6">
              <span className="text-secondary-content text-[10px] font-bold">A</span>
            </div>
            <div className="bg-accent flex aspect-square w-5 items-center justify-center rounded lg:w-6">
              <span className="text-accent-content text-[10px] font-bold">A</span>
            </div>
            <div className="bg-neutral flex aspect-square w-5 items-center justify-center rounded lg:w-6">
              <span className="text-neutral-content text-[10px] font-bold">A</span>
            </div>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="relative inline-block">
      {/* 📦 Wrapped button + label inside a clean column box layout */}
      <div className="flex flex-col items-center gap-1">
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setAuthMessage(""); 
          }}
          className="h-10 w-10 flex items-center justify-center rounded-full bg-base-200 border border-base-300 text-base-content shadow-md hover:bg-base-300 transition-colors shrink-0 focus:outline-none"
        >
          <span className="text-base font-bold leading-none select-none pb-0.5">
            {isOpen ? "🔽" : "▶️"}
          </span>
        </button>

        <span className="text-[10px] uppercase font-bold tracking-wider text-base-content/70 whitespace-nowrap select-none">
          Choose Theme
        </span>
      </div>

      {/* 📋 Dropdown Content Card Grid */}
      {isOpen && (
        <div className="absolute top-12 right-0 w-[22rem] md:w-[32rem] bg-base-100 border border-base-300 shadow-2xl rounded-box z-50 overflow-hidden">
          
          {/* 🚨 Preview Active Alert Message Banner */}
          {authMessage && (
            <div className="bg-error text-error-content text-sm font-bold p-3 text-center transition-all duration-300 animate-pulse">
              {authMessage} (Previewing for 5s)
            </div>
          )}

          <div className="p-4 max-h-[75vh] overflow-y-auto">
            
            <h3 className="font-bold text-base-content/50 mb-3 uppercase text-xs tracking-wider">Light Themes</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {lightThemes.map((theme) => (
                <ThemeCard key={theme} theme={theme} modeType="light" />
              ))}
            </div>

            <div className="divider"></div>

            <h3 className="font-bold text-base-content/50 mb-3 uppercase text-xs tracking-wider">Dark Themes</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {darkThemes.map((theme) => (
                <ThemeCard key={theme} theme={theme} modeType="dark" />
              ))}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}