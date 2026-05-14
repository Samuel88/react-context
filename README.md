# React Context API

## Cos'è il problema che risolve Context?

React passa i dati **dall'alto verso il basso** tramite le `props`.  
Funziona bene quando padre e figlio sono vicini, ma diventa scomodo quando lo stesso dato (es. tema, utente loggato, carrello) serve in molti punti dell'albero distanti tra loro. Questo problema si chiama **prop drilling**.

La **Context API** risolve il prop drilling con l'immagine di un **canale d'acqua**:

```
createContext()   →  scava il canale nel terreno
ThemeContext      →  il canale stesso (il fiume)
ThemeProvider     →  la sorgente: chi getta i dati nell'acqua
value             →  gli oggetti che scorrono nel canale
useContext()      →  il secchio con cui pescare i dati
custom hook       →  un pescatore specializzato (con controllo di sicurezza)
```

![Schema React Context API](React%20Context%20API.png)

> **Regola chiave:** il Provider deve stare **a monte** di tutti i componenti
> che vogliono leggere i dati. Per questo lo mettiamo in cima all'albero in `App.jsx`.

---

## I tre passi della Context API

### Passo 1 — Scava il canale

```jsx
// contexts/ThemeContext.jsx
import { createContext } from 'react';

const ThemeContext = createContext(null);
//                                 ^^^
// null = valore di fallback se manca il Provider a monte
// (il nostro custom hook lo usa come segnale di errore)
```

### Passo 2 — Definisci la sorgente (Provider)

```jsx
function ThemeProvider({ children }) {
    const [theme, setTheme] = useState('light');

    const value = { theme, setTheme };

    return (
        <ThemeContext value={value}>   {/* ← getta i dati nel canale */}
            {children}
        </ThemeContext>
    );
}
```

### Passo 3 — Pesca dal canale (useContext + custom hook)

```jsx
// hooks/useTheme.js
function useTheme() {
    const context = useContext(ThemeContext);

    if (context === null) {
        // Nessun Provider trovato a monte → errore chiaro in sviluppo
        throw new Error('ThemeProvider non trovato a monte del componente.');
    }

    return context;
}

// In qualsiasi componente figlio:
function ThemeButton() {
    const { theme, toggleTheme } = useTheme(); // pesca dal canale
    return <button onClick={toggleTheme}>{theme}</button>;
}
```

---

## Struttura del progetto

```
src/
├── contexts/
│   ├── ThemeContext.jsx    # Esempio semplice: tema chiaro/scuro + nome app
│   └── ProductContext.jsx  # Esempio complesso: lista prodotti e carrello
│
├── hooks/
│   ├── useTheme.js         # Pescatore per ThemeContext (con guard su null)
│   └── useProducts.js      # Pescatore per ProductContext (con guard su null)
│
├── layouts/
│   └── MainLayout.jsx      # Applica data-bs-theme a tutta la pagina
│
├── components/
│   ├── Header.jsx          # Consuma ThemeContext E ProductContext
│   └── ThemeButton.jsx     # Toggle chiaro/scuro
│
└── pages/
    ├── Home.jsx            # Fetch prodotti → salva nel ProductContext
    ├── ProductSingle.jsx   # Legge prodotti + addToCart dal ProductContext
    └── NotFound.jsx        # 404
```

### Differenza tra i due contesti

| | `ThemeContext` | `ProductContext` |
|---|---|---|
| **Complessità** | Semplice | Avanzato |
| **Dati** | `theme`, `appName` | `products[]`, `cartProducts[]` |
| **Logica** | `toggleTheme()` | `addToCart()` con merge qty |
| **Consumatori** | Header, ThemeButton, MainLayout | Header, Home, ProductSingle |

> `Header` consuma **entrambi** i context: dimostra che un componente può
> pescare da più canali contemporaneamente.

---

## Eseguire il progetto

```bash
npm install
npm run dev
```

I dati dei prodotti provengono dall'API pubblica [Fake Store API](https://fakestoreapi.com).
