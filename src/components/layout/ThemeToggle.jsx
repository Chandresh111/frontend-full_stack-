import { useThemeContext } from '../../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle"
      type="button"
    >
      {theme === 'light' ? 'Dark' : 'Light'} mode
    </button>
  );
};

export default ThemeToggle;