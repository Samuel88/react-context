import useTheme from "../hooks/useTheme";

function ThemeButton() {

    const { theme, toggleTheme } = useTheme();

    const btnClass = (theme === 'light') ?
        'btn-dark' : 'btn-light';

    const handleClick = () => {
        toggleTheme();
    };

    return (
        <button className={`btn ${btnClass}`}
            onClick={handleClick}>
            Cambia tema
        </button>
    )
}
export default ThemeButton;