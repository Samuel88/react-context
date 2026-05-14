import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

// ─── PASSO 3: pesca dal canale (custom hook) ─────────────────────────────────
// useTheme è un "pescatore specializzato": usa useContext per prendere i dati
// dal ThemeContext e aggiunge un controllo di sicurezza.
// Se il valore è null, significa che nessun ThemeProvider è stato posizionato
// a monte — errore di configurazione, non un caso normale.
function useTheme() {
    const context = useContext(ThemeContext);

    if (context === null) {
        throw new Error(
            'useTheme: ThemeProvider non trovato a monte del componente. ' +
            'Verifica di aver avvolto l\'app con <ThemeProvider> in App.jsx.'
        );
    }

    return context;
}

export default useTheme;