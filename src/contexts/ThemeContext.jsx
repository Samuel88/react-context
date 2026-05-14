import { useState } from "react";
import { createContext } from "react";

// Il nostro CANALE di comunicazione
const ThemeContext = createContext(null);

// La persona in cima al ruscello che getterà COSE
// nel canale (Provider)
function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');
    const [appName, setAppName] = useState('My App');

    const toggleTheme = () => {
        if (theme === 'light') {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }

    const robaDaLanciareNelCanale = {
        theme,
        toggleTheme,
        appName,
        setAppName
    };

    return (
        <ThemeContext value={robaDaLanciareNelCanale}>
            {children}
        </ThemeContext>
    );
}

export {
    ThemeContext,
    ThemeProvider
}