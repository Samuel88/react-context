import useTheme from "../hooks/useTheme";

// ThemeButton pesca theme e toggleTheme dal canale tramite useTheme().
// btn-outline-secondary si adatta automaticamente a entrambi i temi Bootstrap.
function ThemeButton() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button className="btn btn-outline-secondary btn-sm" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Tema scuro' : '☀️ Tema chiaro'}
        </button>
    );
}

export default ThemeButton;