import { useState, createContext } from "react";

// ─── PASSO 1: scava il canale ─────────────────────────────────────────────────
// createContext() crea il "fiume". Il valore iniziale null serve come
// segnale di errore: se un componente usa useContext(ThemeContext) senza
// trovare un ThemeProvider a monte, otterrà null — e il nostro custom hook
// lo intercetterà con un messaggio chiaro (vedi useTheme.js).
const ThemeContext = createContext(null);

// ─── PASSO 2: definisci la sorgente (Provider) ───────────────────────────────
// ThemeProvider è la "persona alla sorgente del fiume":
// gestisce i dati del tema e li getta nel canale tramite la prop `value`.
// Tutti i componenti figli, a qualsiasi profondità, possono pescarli.
function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light'); // 'light' | 'dark'
    const [appName, setAppName] = useState('React Shop');

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    // Oggetti lanciati nel canale: chiunque sia a valle può prenderli
    const value = {
        theme,       // stato corrente del tema
        toggleTheme, // funzione per cambiarlo
        appName,     // nome dell'app mostrato nell'Header
        setAppName,
    };

    return (
        <ThemeContext value={value}>
            {children}
        </ThemeContext>
    );
}

export { ThemeContext, ThemeProvider };