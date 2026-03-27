export default function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      className="hover:scale-110 transition-transform duration-300 text-indigo-400"
      onClick={onToggle}
      id="theme-toggle"
    >
      <span className="material-symbols-outlined" id="theme-icon">
        {isDark ? 'dark_mode' : 'light_mode'}
      </span>
    </button>
  );
}
