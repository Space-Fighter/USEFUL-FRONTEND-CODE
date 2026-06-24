import "./index.css";
import ThemeToggle from "./components/ThemeToggle";
import ThemeDropdown from "./components/ThemeDropdown";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { 
    currentMode, 
    currTheme, 
    currLightTheme, // 👈 Grab this
    currDarkTheme,  // 👈 Grab this
    toggleMode, 
    lightThemes, 
    darkThemes, 
    updatePreference 
  } = useTheme();

  return (
    <div className="relative min-h-screen w-full bg-base-100 text-base-content transition-colors duration-300">
      
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <ThemeToggle 
          currentMode={currentMode} 
          toggleMode={toggleMode} 
        />
        <ThemeDropdown 
          lightThemes={lightThemes} 
          darkThemes={darkThemes} 
          currLightTheme={currLightTheme} // 👈 Pass it down
          currDarkTheme={currDarkTheme}   // 👈 Pass it down
          updatePreference={updatePreference} 
        />
      </div>
      <main className="p-8 max-w-4xl mx-auto space-y-8">
        {/* Header Section */}
        <div>
          <h1 className="text-4xl font-black tracking-tight">Theme Playground</h1>
          <p className="mt-2 text-base-content/70">
            Test how your current theme styles interactive web components.
          </p>
        </div>

        {/* 1. Surfaces Hierarchy Demo */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">1. Base Layers & Surfaces</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-base-100 border border-base-content/10 p-4 rounded-xl shadow-sm">
              <span className="font-mono text-xs opacity-60">bg-base-100</span>
              <p className="font-semibold mt-1">Main Canvas Background</p>
            </div>
            <div className="bg-base-200 p-4 rounded-xl">
              <span className="font-mono text-xs opacity-60">bg-base-200</span>
              <p className="font-semibold mt-1">Cards / Sidebar Surface</p>
            </div>
            <div className="bg-base-300 p-4 rounded-xl">
              <span className="font-mono text-xs opacity-60">bg-base-300</span>
              <p className="font-semibold mt-1">Nested Inner Containers</p>
            </div>
          </div>
        </section>

        {/* 2. Interactive Buttons Demo */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">2. Brand Interactive Elements</h2>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary">Primary Action</button>
            <button className="btn btn-secondary">Secondary Option</button>
            <button className="btn btn-accent">Accent Highlight</button>
            <button className="btn btn-neutral">Neutral System</button>
            <button className="btn btn-ghost">Ghost Link</button>
          </div>
        </section>

        {/* 3. Notification Badges & Status Demo */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">3. Feedback & Status Flags</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="alert alert-info py-2 text-sm rounded-lg">System Update</div>
            <div className="alert alert-success py-2 text-sm rounded-lg">Task Complete</div>
            <div className="alert alert-warning py-2 text-sm rounded-lg">Low Disk Space</div>
            <div className="alert alert-error py-2 text-sm rounded-lg">Connection Lost</div>
          </div>
        </section>

        {/* 4. Common Forms Control Demo */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold">4. Active Inputs & Indicators</h2>
          <div className="flex flex-wrap items-center gap-6 bg-base-200 p-4 rounded-xl">
            <input type="checkbox" defaultChecked className="checkbox checkbox-primary" />
            <input type="radio" name="radio-demo" defaultChecked className="radio radio-secondary" />
            <input type="toggle" defaultChecked className="toggle toggle-accent" />
            <input type="range" min="0" max="100" defaultValue="70" className="range range-xs max-w-xs" />
          </div>
        </section>
      </main>
            
    </div>
  );
}

export default App;