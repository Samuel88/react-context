import { useContext } from 'react';
import { ProductContext } from '../contexts/ProductContext';

// ─── PASSO 3: pesca dal canale (custom hook) ─────────────────────────────────
// Stesso schema di useTheme, ma per il ProductContext.
// Il controllo su null garantisce un messaggio d'errore leggibile in sviluppo.
function useProducts() {
    const context = useContext(ProductContext);

    if (context === null) {
        throw new Error(
            'useProducts: ProductProvider non trovato a monte del componente. ' +
            'Verifica di aver avvolto l\'app con <ProductProvider> in App.jsx.'
        );
    }

    return context;
}

export default useProducts;