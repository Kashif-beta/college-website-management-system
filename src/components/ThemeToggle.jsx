// src/components/ThemeToggle.jsx
import { useTheme } from '../context/ThemeContext';

const SunIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-14 h-8 rounded-full transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${className} ${
        isDark ? 'bg-indigo-600 shadow-lg shadow-indigo-500/30' : 'bg-amber-400 shadow-lg shadow-amber-400/30'
      }`}
      aria-label="Toggle dark mode"
    >
      <div
        className={`absolute top-1 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 ${
          isDark ? 'left-7 bg-[#0f172a]' : 'left-1 bg-white'
        }`}
      >
        {isDark ? (
          <MoonIcon className="w-3.5 h-3.5 text-indigo-300" />
        ) : (
          <SunIcon className="w-3.5 h-3.5 text-amber-600" />
        )}
      </div>
      
      {/* Background icons for decoration */}
      <span className={`absolute left-2 top-1/2 -translate-y-1/2 transition-opacity duration-300 ${isDark ? 'opacity-0' : 'opacity-50'}`}>
        <SunIcon className="w-3 h-3 text-amber-700" />
      </span>
      <span className={`absolute right-2 top-1/2 -translate-y-1/2 transition-opacity duration-300 ${isDark ? 'opacity-50' : 'opacity-0'}`}>
        <MoonIcon className="w-3 h-3 text-indigo-300" />
      </span>
    </button>
  );
};

export default ThemeToggle;