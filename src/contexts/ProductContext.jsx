import { useState, createContext } from "react";

// ─── PASSO 1: scava il canale ─────────────────────────────────────────────────
// Questo è il canale per i dati dei prodotti e del carrello.
// È separato da ThemeContext perché i due "fiumi" trasportano dati diversi
// e possono essere consumati indipendentemente.
const ProductContext = createContext(null);

// ─── PASSO 2: definisci la sorgente (Provider) ───────────────────────────────
// ProductProvider gestisce due stati: la lista prodotti e il carrello.
// Espone anche la funzione addToCart, che è la logica "di business" del carrello.
// Centralizzarla qui significa che qualsiasi componente può aggiungere al
// carrello senza conoscere com'è implementato.
function ProductProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [cartProducts, setCartProducts] = useState([]);
    // cartProducts: [{ id: number, qty: number }, ...]

    // Aggiunge un prodotto al carrello. Se è già presente, incrementa la qty.
    const addToCart = (productId) => {
        const inCart = cartProducts.find(p => p.id === productId);

        if (!inCart) {
            // Prima aggiunta: crea una nuova voce con qty 1
            setCartProducts([...cartProducts, { id: productId, qty: 1 }]);
        } else {
            // Già presente: sostituisce solo l'elemento corrispondente
            setCartProducts(cartProducts.map(p =>
                p.id === productId ? { ...p, qty: p.qty + 1 } : p
            ));
        }
    };

    // Tutto ciò che viene gettato nel canale è accessibile a valle
    const value = {
        products,
        setProducts,
        cartProducts,
        addToCart,
    };

    return (
        <ProductContext value={value}>
            {children}
        </ProductContext>
    );
}

export { ProductContext, ProductProvider };